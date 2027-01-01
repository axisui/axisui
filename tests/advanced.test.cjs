const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const postcss = require('postcss');
const read = f => fs.readFileSync(require('node:path').join(__dirname, '../src', f), 'utf8');
test('state selectors and responsive combinations exist', () => {
    const root = postcss.parse(read('responsive/states.css'));
    const found = new Set(); root.walkRules(r => r.selectors.forEach(s => found.add(s)));
    for (const state of ['hover', 'focus', 'focus-visible', 'active', 'disabled']) for (const bp of ['', ...require('../scripts/ranges.cjs').map(r => r.key + '\\:')]) for (const name of ['rotate-45', 'blur-4', 'animate-spin', 'px-4', 'items-center']) assert.ok(found.has('.' + bp + state + '\\:' + name + ':' + state));
});
test('transform and filter declarations compose using shared expressions', () => {
    for (const [file, prop, names] of [['transforms', 'transform', ['rotate-45', 'scale-110', 'translate-x-4']], ['filters', 'filter', ['blur-4', 'brightness-125', 'contrast-150']]]) {
        const values = []; postcss.parse(read('utilities/' + file + '.css')).walkRules(r => { if (names.includes(r.selector.slice(1))) values.push(r.nodes.find(d => d.prop === prop).value) }); assert.equal(values.length, 3); assert.equal(new Set(values).size, 1);
    }
});

test('responsive states follow ascending mobile-first thresholds', () => {
    const root = postcss.parse(read('responsive/states.css'));
    const groups = root.nodes.filter(n => n.type === 'atrule' && n.params.startsWith('(min-width:') && n.nodes.some(child => child.type === 'atrule' && child.params === '(hover: hover)'));
    assert.deepEqual(groups.map(n => n.params), [0, 576, 768, 992, 1200, 1400].map(n => `(min-width: ${n}px)`));
    for (const [i, group] of groups.entries()) {
        const key = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'][i];
        const found = new Set(); group.walkRules(r => r.selectors.forEach(s => found.add(s)));
        assert.ok(found.has(`.${key}\\:hover\\:rotate-45:hover`));
    }
});
