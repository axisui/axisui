const bp = require('./breakpoints.json');
// Mobile-first: larger thresholds must be emitted later in the cascade.
// xs is an explicit alias for the base viewport range, with no upper bound.
module.exports = Object.entries(bp)
    .sort(([, a], [, b]) => a - b)
    .map(([key, min]) => ({ key, min, query: `(min-width: ${min}px)` }));
