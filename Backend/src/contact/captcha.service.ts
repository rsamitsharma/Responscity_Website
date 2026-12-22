import { execFile } from 'node:child_process';
import { randomInt, randomUUID } from 'node:crypto';
import { promisify } from 'node:util';
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import svgCaptcha from 'svg-captcha';

const execFileAsync = promisify(execFile);

// svg-captcha's default export draws any text as glyph paths (no <text> nodes),
// so the question cannot be scraped from the markup. Its typings only declare
// the named helpers, and createMathExpr does not return the operands, which the
// audio version needs; hence the cast.
const renderCaptchaSvg = svgCaptcha as unknown as (
  text: string,
  options?: Parameters<typeof svgCaptcha.create>[0],
) => string;

const OPERAND_MIN = 1;
const OPERAND_MAX = 20;
const CAPTCHA_TTL_MS = 5 * 60 * 1000;
const MAX_CHALLENGES = 5000;
const ANSWER_FORMAT = /^\d{1,3}$/;

interface CaptchaEntry {
  left: number;
  right: number;
  expiresAt: number;
}

export interface CaptchaChallenge {
  id: string;
  image: string;
}

@Injectable()
export class CaptchaService {
  private readonly logger = new Logger(CaptchaService.name);
  private readonly challenges = new Map<string, CaptchaEntry>();

  /** Issues an addition question such as "12 + 7 = ?", drawn as an SVG image. */
  create(): CaptchaChallenge {
    this.pruneExpired();
    if (this.challenges.size >= MAX_CHALLENGES) {
      const oldestKey = this.challenges.keys().next().value;
      if (oldestKey) this.challenges.delete(oldestKey);
    }

    const left = this.pickOperand();
    const right = this.pickOperand();
    const svg = renderCaptchaSvg(`${left}+${right}=?`, {
      noise: 2,
      color: false,
      width: 320,
      height: 74,
      fontSize: 52,
    });

    const id = randomUUID();
    this.challenges.set(id, {
      left,
      right,
      expiresAt: Date.now() + CAPTCHA_TTL_MS,
    });

    return {
      id,
      image: `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`,
    };
  }

  /** Single-use verification: always consumes the challenge so it cannot be replayed or brute-forced. */
  verify(id: string, answer: string): void {
    this.pruneExpired();
    const entry = this.challenges.get(id);
    if (!entry) {
      throw new BadRequestException(
        'CAPTCHA expired. Please refresh and try again.',
      );
    }

    this.challenges.delete(id);

    const submitted = answer.trim();
    if (!submitted) {
      throw new BadRequestException('Please enter the answer to the sum.');
    }
    if (!ANSWER_FORMAT.test(submitted)) {
      throw new BadRequestException('Please enter the answer as a number.');
    }
    if (Number(submitted) !== entry.left + entry.right) {
      throw new BadRequestException(
        'Incorrect answer. Please try the new sum.',
      );
    }
  }

  async generateAudio(id: string): Promise<Buffer> {
    this.pruneExpired();
    const entry = this.challenges.get(id);
    if (!entry) {
      throw new NotFoundException(
        'CAPTCHA expired. Please refresh to hear a new question.',
      );
    }

    // Built only from the two server-generated integers, never from user input.
    const spoken = `What is ${entry.left} plus ${entry.right}?`;

    if (process.platform === 'win32') {
      const script = [
        'Add-Type -AssemblyName System.Speech',
        '$s = New-Object System.Speech.Synthesis.SpeechSynthesizer',
        '$s.Rate = -2',
        '$ms = New-Object System.IO.MemoryStream',
        '$s.SetOutputToWaveStream($ms)',
        '$s.Speak($env:CAPTCHA_TEXT)',
        '$s.Dispose()',
        '[Convert]::ToBase64String($ms.ToArray())',
        '$ms.Dispose()',
      ].join('; ');

      try {
        const { stdout } = await execFileAsync(
          'powershell.exe',
          ['-NoProfile', '-NonInteractive', '-Command', script],
          {
            env: { ...process.env, CAPTCHA_TEXT: spoken },
            timeout: 10000,
            maxBuffer: 5 * 1024 * 1024,
          },
        );
        return Buffer.from(stdout.trim(), 'base64');
      } catch (err) {
        this.logger.error(`Windows speech synthesis failed: ${String(err)}`);
        throw new NotImplementedException(
          'Audio playback is unavailable right now.',
        );
      }
    }

    for (const cmd of ['espeak-ng', 'espeak']) {
      try {
        const { stdout } = await execFileAsync(
          cmd,
          ['--stdout', '-s', '110', spoken],
          {
            encoding: 'buffer',
            timeout: 10000,
            maxBuffer: 5 * 1024 * 1024,
          },
        );
        return stdout;
      } catch {
        // Try the next installed TTS binary.
      }
    }

    throw new NotImplementedException(
      'Audio playback is unavailable on this server.',
    );
  }

  private pickOperand(): number {
    return randomInt(OPERAND_MIN, OPERAND_MAX + 1);
  }

  private pruneExpired(): void {
    const now = Date.now();
    for (const [id, entry] of this.challenges) {
      if (entry.expiresAt <= now) this.challenges.delete(id);
    }
  }
}
