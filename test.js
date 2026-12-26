// node test.js
const assert = require('assert');
const src = require('fs').readFileSync(__dirname + '/index.html', 'utf8').match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const { solve, geomean, matrices } = new Function(src + ';return{solve,geomean,matrices}')();

// consistent matrix 4:2:1
let r = solve(3, [2, 4, 2]);
assert(Math.abs(r.w[0] - 4 / 7) < 1e-9 && r.cr < 1e-9);
// circular judgments are inconsistent
assert(solve(3, [9, 1 / 9, 9]).cr > 1);
// opposite answers cancel out
assert(Math.abs(geomean([[3], [1 / 3]])[0] - 1) < 1e-12);
const m = matrices({ goal: 'g', tree: 'a\n  a1\n  a2\nb', alts: ['x', 'y'] });
assert.deepStrictEqual(m.map(x => x.items.length), [2, 2, 2, 2, 2]);
console.log('ok');
