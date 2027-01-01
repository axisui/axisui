const fs = require('node:fs');
const path = require('node:path');
const postcss = require('postcss');
const ranges = require('./ranges.cjs');
const root = path.resolve(__dirname, '../src');
const entry = fs.readFileSync(path.join(root, 'main.css'), 'utf8');
const sources = [...entry.matchAll(/@import "\.\/(.*?)";/g)].map(m => m[1]).filter(f => f.startsWith('utilities/') || f === 'responsive/container.css').map(f => postcss.parse(fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n')));
const states = ['hover', 'focus', 'focus-visible', 'active', 'disabled'];
const out = postcss.root();
out.append(postcss.comment({ text: 'Generated static state utilities. Do not edit.' }));
function copy(source, target, state, bp = '') {
    for (const node of source.nodes) {
        if (node.type === 'comment') continue;
        if (node.type === 'rule') {
            const selector = node.selectors.map(s => s.replace(/\.([\w-]+)$/, (_, name) => '.' + (bp ? bp + '\\:' : '') + state + '\\:' + name + ':' + state)).join(', ');
            target.append(node.clone({ selector }));
        } else if (node.type === 'atrule' && node.nodes) {
            const group = node.clone({ nodes: [] }); copy(node, group, state, bp); target.append(group);
        } else throw Error('Unsupported node: ' + node.type);
    }
}
function emit(target, bp = '') {
    for (const state of states) {
        const group = state === 'hover' ? postcss.atRule({ name: 'media', params: '(hover: hover)' }) : target;
        for (const source of sources) copy(source, group, state, bp);
        if (group !== target) target.append(group);
    }
}
emit(out);
for (const { key, query } of ranges) { const media = postcss.atRule({ name: 'media', params: query }); emit(media, key); out.append(media); }
const dest = path.join(root, 'responsive/states.css'); const css = out.toString() + '\n';
if (process.argv.includes('--check')) { if (fs.readFileSync(dest, 'utf8').replace(/\r\n/g, '\n') !== css) throw Error('State CSS is stale'); } else fs.writeFileSync(dest, css);
