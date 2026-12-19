const model = require('./model.js');
const assert = require('node:assert/strict');

function near(a, b) { assert.ok(Math.abs(a - b) < 1e-9, a + ' versus ' + b); }
const [multiple, short, single] = model.presets.map(([, p]) => model.run(p));
assert.deepEqual(multiple.metrics.map(m => m[1]), ['3', '97.19%', '107']);
assert.deepEqual(single.metrics.map(m => m[1]), ['5', '97.35%', '59']);
assert.equal(short.metrics[0][1], 'None');
assert.match(short.detail, /27 independent healthy shifts/);

// Rank 1 means zero reference scores in the upper tail. Rank 2 allows one.
const zero = 0.95 ** 200;
const one = 200 * 0.05 * 0.95 ** 199;
near(multiple.lines[0][1][0], 100 * (1 - zero));
near(multiple.lines[1][1][1], 100 * (1 - 12 * (zero + one)));
assert.equal(model.run([106, 5, 12, 95]).metrics[0][1], 'None');
assert.equal(model.run([107, 5, 12, 95]).metrics[0][1], '1');

for (const n of [20, 80, 200, 500]) {
  for (const limit of [1, 2.5, 5, 10]) {
    for (const m of [1, 2, 12, 30]) {
      for (const confidence of [90, 95, 99]) {
        const r = model.run([n, limit, m, confidence]);
        const rank = Number(r.metrics[0][1]) || 0;
        const minimum = Number(r.metrics[2][1]);
        const bounds = r.lines[r.lines.length - 2][1];
        assert.equal(rank > 0, n >= minimum);
        assert.equal(rank, bounds.filter(c => c >= confidence).length);
        assert.ok(rank < bounds.length);
        assert.ok(r.labels.length >= 6 && r.labels.length <= 80);
        assert.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(r)));
        for (const [, v] of r.lines) {
          assert.equal(v.length, r.labels.length);
          assert.ok(v.every((x, i) => x >= 0 && x <= 100 && (!i || x <= v[i - 1])));
        }
        assert.ok(bounds.every((x, i) => x <= r.lines[0][1][i]));
      }
    }
  }
}
