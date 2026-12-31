// Maintainer-only static expansion; no consumer-side engine or scanning.
const fs = require('node:fs');
const path = require('node:path');
const postcss = require('postcss');
const root = path.resolve(__dirname, '../src');
const ranges = require('./ranges.cjs');
const entry = fs.readFileSync(path.join(root, 'main.css'), 'utf8');
const files = [...entry.matchAll(/@import "\.\/(.*?)";/g)].map(m => m[1]).filter(f => f.startsWith('utilities/') || f === 'responsive/container.css');
const normalizeEol = text => text.replace(/\r\n/g, '\n');
const sources = files.map(f => postcss.parse(normalizeEol(fs.readFileSync(path.join(root, f), 'utf8'))));
function transform(selector, bp) {
    // Structural row context stays unprefixed; only the utility is varied.
    return selector.split(',').map(part => {
        const s = part.trim();
        const m = s.match(/\.([\w-]+)$/);
        if (!m) throw Error('Unsupported utility selector: ' + s);
        const name = m[1];
        const prefix = s.slice(0, m.index);
        const canonical = prefix + '.' + bp + '\\:' + name;
        const legacy = name.match(/^(col|offset)-(\d+|auto|grow(?:-0)?|shrink(?:-0)?)$/);
        return legacy ? [canonical, prefix + '.' + legacy[1] + '-' + bp + '-' + legacy[2]].join(', ') : canonical;
    }).join(', ');
}
function copyNodes(source, target, bp) {
    for (const node of source.nodes) {
        if (node.type === 'comment') continue;
        if (node.type === 'rule') target.append(node.clone({ selector: transform(node.selector, bp) }));
        else if (node.type === 'atrule' && node.nodes) {
            const group = node.clone({ nodes: [] }); copyNodes(node, group, bp); target.append(group);
        } else throw Error('Unsupported node: ' + node.type);
    }
}
const output = postcss.root();
output.append(postcss.comment({ text: 'Generated static responsive utilities. Edit source modules, then run npm run generate:responsive.' }));
for (const { key: bp, query } of ranges) {
    const media = postcss.atRule({ name: 'media', params: query });
    for (const source of sources) copyNodes(source, media, bp);
    output.append(media);
}
const dest = path.join(root, 'responsive/variants.css');
const css = output.toString() + '\n';
if (process.argv.includes('--check')) { if (!fs.existsSync(dest) || normalizeEol(fs.readFileSync(dest, 'utf8')) !== css) throw Error('Responsive CSS is stale'); }
else fs.writeFileSync(dest, css);
