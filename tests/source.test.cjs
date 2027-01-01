const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../src');
const entry = fs.readFileSync(path.join(root, 'main.css'), 'utf8');
const imports = [...entry.matchAll(/@import "\.\/(.*?)";/g)].map(x => x[1]);
const css = imports.map(x => fs.readFileSync(path.join(root, x), 'utf8')).join('\n');
test('all CSS modules are imported once', () => { const files = fs.readdirSync(root, { recursive: true }).map(x => x.replace(/\\/g, '/')).filter(x => x.endsWith('.css') && x !== 'main.css').sort(); assert.deepEqual([...imports].sort(), files) });
test('all referenced tokens are defined', () => { const defs = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(x => x[1])); for (const x of css.matchAll(/var\((--[\w-]+)/g)) assert.ok(defs.has(x[1]), x[1]) });
test('no repeated standalone class selectors', () => { const seen = new Set(); for (const x of css.matchAll(/^\.(\S+)\s*\{/gm)) { assert.ok(!seen.has(x[1]), x[1]); seen.add(x[1]) } });
test('keyboard focus remains visible', () => { assert.match(css, /:focus-visible\s*\{[^}]*outline:/); assert.doesNotMatch(css, /:focus\s*\{[^}]*outline:\s*none/) });
const postcss = require('postcss');
const variants = postcss.parse(fs.readFileSync(path.join(root, 'responsive/variants.css'), 'utf8'));
const ranges = require('../scripts/ranges.cjs');
test('mobile-first thresholds and cascade order', () => {
    const expected = [0, 576, 768, 992, 1200, 1400];
    assert.deepEqual(ranges.map(r => r.key), ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']);
    assert.deepEqual(ranges.map(r => r.min), expected);
    assert.deepEqual(variants.nodes.filter(n => n.type === 'atrule').map(n => n.params), expected.map(n => `(min-width: ${n}px)`));
    for (const width of [0, 575.9, 576, 767.9, 768, 991.9, 992, 1199.9, 1200, 1399.9, 1400, 1536, 1920, 3840]) {
        assert.equal(ranges.filter(r => width >= r.min).at(-1).min, expected.filter(n => width >= n).at(-1));
    }
});
const selectors = rule => rule.type === 'rule' ? rule.selectors.map(s => s.trim().replace(/\s*>\s*/g, '>')) : [];
const hasRule = (media, names, property, value) => media.nodes.some(rule => names.every(name => selectors(rule).includes(name)) && (!property || rule.nodes.some(d => d.type === 'decl' && d.prop === property && (value === undefined || d.value === value))));
test('all columns and aliases exist at every breakpoint', () => {
    for (const media of variants.nodes.filter(n => n.type === 'atrule')) {
        const { key } = ranges.find(r => r.query === media.params);
        for (let n = 1; n <= 12; n++) {
            const names = [`.${key}\\:col-${n}`, `.col-${key}-${n}`];
            assert.ok(hasRule(media, names, 'width'), `${key}:col-${n}`);
            assert.ok(hasRule(media, names.map(s => '.row>' + s), 'width'), `${key}:col-${n} row`);
        }
    }
});
test('responsive alignment, overflow and spacing are retained', () => {
    for (const media of variants.nodes.filter(n => n.type === 'atrule')) {
        const { key } = ranges.find(r => r.query === media.params);
        for (const name of ['items-center', 'overflow-hidden', 'overflow-x-clip', 'px-4', 'gap-4', 'col-auto', 'offset-0']) assert.ok(hasRule(media, [`.${key}\\:${name}`]), `${key}:${name}`);
        const offsets = [`.${key}\\:offset-0`, `.offset-${key}-0`];
        assert.ok(hasRule(media, offsets, 'margin-left', '0'), `${key}:offset-0 reset`);
        assert.ok(hasRule(media, offsets.map(s => '.row>' + s), 'margin-left', '0'), `${key}:offset-0 row reset`);
    }
});
test('all source utility rules have responsive counterparts', () => { for (const media of variants.nodes.filter(n => n.type === 'atrule')) { let count = 0; media.walkRules(() => count++); let expected = 0; for (const f of imports.filter(f => f.startsWith('utilities/') || f === 'responsive/container.css')) postcss.parse(fs.readFileSync(path.join(root, f), 'utf8')).walkRules(() => expected++); assert.equal(count, expected) } });

test('new utility families are available at every breakpoint', () => {
    for (const media of variants.nodes.filter(n => n.type === 'atrule')) {
        const { key } = ranges.find(r => r.query === media.params);
        for (const name of ['bg-cover', 'shadow-md', 'cursor-pointer', 'select-none', 'duration-300', 'transition-colors']) {
            assert.ok(hasRule(media, [`.${key}\\:${name}`]), `${key}:${name}`);
        }
    }
});
