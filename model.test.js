const assert = require('node:assert/strict');
const model = require('./model.js');
const sample = model.presets.map(([, v]) => model.run(v));
assert.equal(new Set(sample.map(r=>r.verdict)).size,3);
assert.deepEqual(sample[0].metrics.map(x=>x[1]), ['58.00%', '17.82', '7.18']);
assert.deepEqual(sample[1].metrics.map(x=>x[1]), ['100.00%', '10.20', '0.00']);
assert.deepEqual(sample[2].metrics.map(x=>x[1]), ['0.00%', '25.00', '0.00']);
// At cost 21, scanning a clear image ties direct routing. Ties skip the scan.
assert.equal(model.run([0,55,100,21]).metrics[0][1], '0.00%');
for (const q of [0,40,100]) for (const a of [50,58,95])
for (const c of [0,6,30]) for (const t of [50,90,100]) {
  const r = model.run([q,a,t,c]);
  const [self,pooled,perfect] = r.lines.map(s=>s[1]);
  assert.equal(self[r.labels.indexOf(q)].toFixed(2),r.metrics[1][1]);
  assert.ok(r.detail.length<=205);
  for (let i=0;i<r.labels.length;i++) {
    const w=r.labels[i]/100;
    const ideal=(1-w)*Math.min(25,c+4)+w*Math.min(25,c+100-a);
    const average=Math.min(25,c+(1-w)*4+w*(100-a));
    assert.ok(Math.abs(perfect[i]-ideal)<1e-9);
    assert.ok(Math.abs(pooled[i]-average)<1e-9);
    assert.ok(ideal-1e-9<=self[i] && self[i]<=average+1e-9);
    if(t===50) assert.ok(Math.abs(self[i]-average)<1e-9);
    if(t===100) assert.ok(Math.abs(self[i]-ideal)<1e-9);
  }
}
console.log('Self-check costs, diagnostic limits, scan ties and boundary settings passed.');
