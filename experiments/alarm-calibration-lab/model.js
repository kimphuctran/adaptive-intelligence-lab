// One maximum per healthy shift. Each detector is frozen before calibration.
const model = {
  title: 'Alarm calibration lab',
  area: 'Industrial AI',
  question: 'How much evidence does a maintenance alarm need before installation?',
  description: 'A plant compares several anomaly detectors. Each reports its highest score per shift. Choose a threshold that limits unnecessary inspections, even if the team picks its detector after seeing the reference data.',
  reference: 'This example isolates the effect of limited reference data on alarm design. It uses ranked shift maxima to study uncertainty across installations. It does not reproduce a sequential mixture detector or estimate how quickly faults will be found.',
  controls: [
    ['Healthy shifts', '', 20, 500, 1, 200],
    ['False alarm limit', '%', 1, 10, 0.5, 5],
    ['Candidate detectors', '', 1, 30, 1, 12],
    ['Required confidence', '%', 90, 99, 1, 95]
  ],
  presets: [
    ['Screen 12 models', [200, 5, 12, 95]],
    ['Short reference', [80, 5, 12, 95]],
    ['One fixed model', [200, 5, 1, 95]]
  ],
  chart: 'Confidence that the false alarm limit holds',
  x: 'Threshold rank from highest score',
  y: '%',
  formula: 'X ∼ Binomial(n, α)   ·   C(r) = max(0, 1 − m × Pr[X < r])',
  notes: [
    'For each of m fixed detectors, rank the maxima of n independent healthy shifts from high to low. Trigger once if the next maximum exceeds the rth score. Assume continuous scores and unchanged operating conditions. Within a shift, sensor readings may be dependent.',
    'For one detector, X counts calibration scores above the population quantile at 1 − α. If X is below r, the installed false alarm probability exceeds α. The union bound gives simultaneous confidence C across calibration samples, even if detectors share data. Higher ranks lower the threshold. Drift or refitting after calibration can invalidate this calculation.'
  ],
  exercise: 'Compare one fixed model with twelve candidates on the same 200 shifts. Then shorten the reference to 80 shifts. How many more healthy shifts would support even the highest threshold?',
  run([n, limit, m, confidence]) {
    const alpha = limit / 100;
    const target = confidence / 100;
    const minimum = Math.ceil(Math.log((1 - target) / m) / Math.log1p(-alpha));
    const spread = Math.sqrt(n * alpha * (1 - alpha));
    const count = Math.min(n, Math.max(6, Math.ceil(n * alpha + 2 * spread)));
    const labels = Array.from({length: count}, (_, i) => i + 1);
    const single = [];
    const joint = [];
    let rank = 0;
    let tail = 0;
    let mass = Math.exp(n * Math.log1p(-alpha));
    // Sum Pr[X = k] from k = 0 to r - 1 by the binomial mass recurrence.
    for (let k = 0; k < n; k++) {
      tail += mass;
      const lower = Math.max(0, 1 - m * tail);
      if (lower >= target) rank = k + 1;
      if (k < count) {
        single.push(100 * Math.max(0, 1 - tail));
        joint.push(100 * lower);
      }
      if (k + 1 >= count && lower < target) break;
      mass *= ((n - k) / (k + 1)) * (alpha / (1 - alpha));
    }
    const lines = [['One detector', single]];
    if (m > 1) lines.push(['All ' + m + ' detectors', joint]);
    lines.push(['Required', labels.map(() => confidence)]);
    const at = rank || 1;
    const lower = joint[at - 1];
    // Truncation avoids rounding a lower bound upwards to a claim of certainty.
    const shown = (Math.floor(lower * 100) / 100).toFixed(2) + '%';
    const ordinal = r => r + ([11, 12, 13].includes(r % 100) ? 'th' :
      ({1: 'st', 2: 'nd', 3: 'rd'}[r % 10] || 'th'));
    const rule = rank === 1 ? 'highest' : ordinal(rank) + ' highest';
    return {
      metrics: [
        ['Largest valid rank', rank ? String(rank) : 'None', 'Rank 1 is the highest score'],
        ['Confidence bound', shown, 'At rank ' + at + ' across all candidates'],
        ['Minimum shifts', String(minimum), 'For rank 1 to meet the target']
      ],
      verdict: rank ? 'Use the ' + rule + ' score as the threshold' : 'No rank clears the confidence check',
      detail: rank
        ? 'Rank ' + rank + ' meets the ' + confidence + '% confidence target for a false alarm limit of ' + limit + '% per healthy shift. Moving to rank ' + (rank + 1) + ' lowers the confidence bound to ' + (Math.floor(joint[rank] * 100) / 100).toFixed(2) + '%.'
        : 'Even the highest score gives a confidence bound of ' + shown + '. Add ' + (minimum - n) + ' independent healthy shift' + (minimum - n === 1 ? '' : 's') + ' to meet this target at rank 1 with the same fixed detector set.',
      labels, lines
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
