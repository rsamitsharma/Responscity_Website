// Files that webpack.config.js builds into main.js (and test/asset-transform.js
// provides under Jest).

/** A Handlebars template: its text. */
declare module '*.hbs' {
    const source: string;
    export default source;
}

/** A PNG image: a `data:image/png;base64,...` URI. */
declare module '*.png' {
    const dataUri: string;
    export default dataUri;
}
