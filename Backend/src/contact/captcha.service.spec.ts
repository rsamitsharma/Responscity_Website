import { BadRequestException, NotFoundException } from '@nestjs/common';
import { CaptchaService } from './captcha.service';

describe('CaptchaService', () => {
  let service: CaptchaService;

  /** Makes the next challenge ask left + right. */
  const fixOperands = (left: number, right: number) =>
    jest
      .spyOn(service as unknown as { pickOperand: () => number }, 'pickOperand')
      .mockReturnValueOnce(left)
      .mockReturnValueOnce(right);

  beforeEach(() => {
    service = new CaptchaService();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('creates a vector SVG addition question without exposing <text> nodes or the answer', () => {
    const challenge = service.create();

    expect(challenge.id).toBeTruthy();
    expect(challenge.image.startsWith('data:image/svg+xml;base64,')).toBe(true);
    expect(Object.keys(challenge).sort()).toEqual(['id', 'image']);

    const svg = Buffer.from(
      challenge.image.replace('data:image/svg+xml;base64,', ''),
      'base64',
    ).toString('utf8');
    expect(svg).toContain('<path');
    expect(svg).not.toContain('<text');
  });

  it('picks operands between 1 and 20', () => {
    const picks = Array.from({ length: 500 }, () =>
      (service as unknown as { pickOperand: () => number }).pickOperand(),
    );
    expect(Math.min(...picks)).toBeGreaterThanOrEqual(1);
    expect(Math.max(...picks)).toBeLessThanOrEqual(20);
  });

  it('accepts the correct sum and consumes the challenge', () => {
    fixOperands(12, 7);
    const challenge = service.create();

    expect(() => service.verify(challenge.id, ' 19 ')).not.toThrow();
    // Replay must fail because the challenge is single-use.
    expect(() => service.verify(challenge.id, '19')).toThrow(
      BadRequestException,
    );
  });

  it('rejects a wrong sum and consumes the challenge', () => {
    fixOperands(12, 7);
    const challenge = service.create();

    expect(() => service.verify(challenge.id, '20')).toThrow(
      BadRequestException,
    );
    expect(() => service.verify(challenge.id, '19')).toThrow(
      BadRequestException,
    );
  });

  it('rejects answers that are not whole numbers', () => {
    for (const answer of ['', '19.0', '1e1', 'nineteen', '-19', '1234']) {
      fixOperands(12, 7);
      const challenge = service.create();
      expect(() => service.verify(challenge.id, answer)).toThrow(
        BadRequestException,
      );
    }
  });

  it('rejects unknown challenge IDs', () => {
    expect(() => service.verify('missing-id', '19')).toThrow(
      BadRequestException,
    );
  });

  it('throws NotFoundException when requesting audio for an unknown ID', async () => {
    await expect(service.generateAudio('missing-id')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  if (process.platform === 'win32') {
    it('generates a valid RIFF WAV buffer for audio playback on Windows', async () => {
      const challenge = service.create();
      const wav = await service.generateAudio(challenge.id);
      expect(wav.length).toBeGreaterThan(1000);
      expect(wav.subarray(0, 4).toString('ascii')).toBe('RIFF');
    });
  }
});
