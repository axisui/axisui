const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
test('production bundles are smaller and contain no inline source maps', { skip: !process.env.AXISUI_CHECK_DIST }, () => {
    const read = name => fs.readFileSync(path.join(__dirname, '../dist', name));
    const normal = read('axisui.css');
    const min = read('axisui.min.css');
    assert.ok(min.length < normal.length);
    for (const css of [normal, min]) assert.doesNotMatch(css.toString(), /sourceMappingURL=data:/);
});
