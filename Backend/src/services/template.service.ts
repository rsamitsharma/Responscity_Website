import { Injectable } from '@nestjs/common';
import * as handlebars from 'handlebars';
import contactRequest from '../templates/contact-request.hbs';
import contactRequestText from '../templates/contact-request.text.hbs';

// The templates are built into dist/main.js by webpack (see webpack.config.js),
// so nothing is read from disk at runtime.
const SOURCES: Record<string, string> = {
    'contact-request': contactRequest,
    'contact-request.text': contactRequestText,
};

/**
 * Renders the Handlebars email templates in `src/templates`.
 *
 * Templates are compiled on first use and kept, so a hot endpoint does not
 * re-parse the file on every request.
 */
@Injectable()
export class TemplateService {
    private readonly cache = new Map<string, handlebars.TemplateDelegate>();
    private readonly hb = handlebars.create();

    constructor() {
        // {{lines message}}: the text stays escaped; only its line breaks become <br>.
        this.hb.registerHelper(
            'lines',
            (text: unknown) =>
                new this.hb.SafeString(
                    this.hb.Utils.escapeExpression(typeof text === 'string' ? text : '').replace(
                        /\r?\n/g,
                        '<br>',
                    ),
                ),
        );
        // {{tel phone}}: a number as typed ("+91 99253 22426") cut down to what a tel: link needs.
        this.hb.registerHelper('tel', (phone: unknown) =>
            typeof phone === 'string' ? phone.replace(/[^\d+]/g, '') : '',
        );
    }

    /** `name` is the file name without the `.hbs` extension. */
    render(name: string, context: Record<string, unknown>): string {
        let template = this.cache.get(name);

        if (!template) {
            const source = SOURCES[name];
            if (source === undefined) {
                throw new Error(`Unknown email template: ${name}`);
            }
            template = this.hb.compile(source);
            this.cache.set(name, template);
        }

        return template(context);
    }
}
