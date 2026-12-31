const bp = require('./breakpoints.json');
// sm is an optional narrower override inside md, retained for compatibility.
const lower = { 'xxl': 'xl', xl: 'lg', lg: 'md', md: 'xs', sm: 'xs' };
module.exports = Object.entries(bp).map(([key, max]) => ({ key, max, min: lower[key] ? bp[lower[key]] : null, query: lower[key] ? `(${bp[lower[key]]}px < width <= ${max}px)` : `(width <= ${max}px)` }));
