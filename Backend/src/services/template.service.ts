import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Injectable } from '@nestjs/common';
import * as handlebars from 'handlebars';

/**
 * Renders the Handlebars email templates in `src/templates`.
 *
 * Templates are compiled on first use and kept, so a hot endpoint does not
 * re-parse the file on every request.
 */
@Injectable()
export class TemplateService {
    private readonly cache = new Map<string, handlebars.TemplateDelegate>();

    /** `name` is the file name without the `.hbs` extension. */
    render(name: string, context: Record<string, unknown>): string {
        let template = this.cache.get(name);

        if (!template) {
            // Resolved relative to this file, so it works both from src/ (ts-node)
            // and from dist/ after a build — nest-cli copies the .hbs files across.
            template = handlebars.compile(
                readFileSync(join(__dirname, '..', 'templates', `${name}.hbs`), 'utf8'),
            );
            this.cache.set(name, template);
        }

        return template(context);
    }
}
