// Used by `nest build` / `nest start` (see nest-cli.json). Nest passes in its own
// defaults: entry src/main.ts, output dist/main.js, ts-loader, and npm packages
// left external (they still load from node_modules at runtime).
//
// On top of that, dist/ holds just main.js + main.js.map: the email templates
// (.hbs) and their images (.png) are built into main.js instead of being copied
// next to it.
module.exports = (options) => ({
  ...options,
  devtool: 'source-map',
  module: {
    ...options.module,
    rules: [
      ...options.module.rules,
      // import source from './x.hbs' -> the template text
      { test: /\.hbs$/, type: 'asset/source' },
      // import dataUri from './x.png' -> 'data:image/png;base64,...'
      { test: /\.png$/, type: 'asset/inline' },
    ],
  },
});
