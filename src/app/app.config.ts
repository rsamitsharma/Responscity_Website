import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // The enquiry form posts to the NestJS backend.
    provideHttpClient(),
    provideRouter(
      routes,
      // The markup links to in-page anchors (#form-projects, #fintech-anchor…),
      // so the router needs to honour fragments and reset scroll on navigation.
      // App (app.ts) fine-tunes the anchor jumps.
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
  ],
};
