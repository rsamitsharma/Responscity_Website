/**
 * Base URL of the NestJS backend (`Backend/`, `npm run start:dev`).
 *
 * In production the API is expected behind `/api` on the site's own origin;
 * the dev server runs on a different port, so localhost is special-cased
 * rather than wiring up environment file replacement for one constant.
 */
export const API_BASE_URL =
  location.hostname === 'localhost' || location.hostname === '127.0.0.1'
    ? 'http://localhost:3000/api'
    : '/api';
