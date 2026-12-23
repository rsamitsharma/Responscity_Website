// Jest stand-in for the webpack asset rules in webpack.config.js, so specs can
// import .hbs templates (as text) and .png images (as data URIs) the same way.
const { readFileSync } = require('node:fs');

module.exports = {
  process(sourceText, sourcePath) {
    const value = sourcePath.endsWith('.png')
      ? `data:image/png;base64,${readFileSync(sourcePath).toString('base64')}`
      : sourceText;
    return { code: `module.exports = ${JSON.stringify(value)};` };
  },
};
