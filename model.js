const model = {
  title: 'Adaptive intelligence',
  area: 'Cognitive self-modelling',
  question: 'Can a sorter tell when its own camera is worth using?',
  description: 'One parcel in four needs a second route. A sorter can choose the usual route immediately or pay to read a label. Its camera sometimes fogs up. A fallible self-check gives the sorter a clue about its ability to read.',
  reference: 'Adaptive intelligence involves choosing which information to seek. Here a model of the agent’s own sensing capacity changes the expected value of a new observation, even though the parcel mix stays fixed.',
  controls: [
    ['Fogged cameras', '%', 0, 100, 5, 40],
    ['Read accuracy in fog', '%', 50, 95, 1, 58],
    ['Self-check accuracy', '%', 50, 100, 1, 90],
    ['Scan cost', 'pts', 0, 30, 1, 6]
  ],
  presets: [
    ['Selective scanning', [40, 58, 90, 6]],
    ['Read every label', [40, 88, 90, 3]],
    ['Costly scans', [40, 58, 90, 25]]
  ],
  chart: 'Expected cost across camera conditions',
  x: 'Share of fogged cameras (%)',
  y: 'Points per parcel',
  formula: 'Scan if c + 100(1 − a) < 25   ·   Expected cost = Σ P(flag) × min(25, c + 100(1 − a))',
  notes: [
    'A wrong route costs 100 points. Without a scan the usual route costs 25 points on average. A clear camera reads correctly 96% of the time. Errors are symmetric across routes. The optional scan costs c points and a is the expected read accuracy given the self-check result.',
    'The free self-check identifies each camera state with the same probability. The sorter knows these rates and the mix of conditions. The pooled policy ignores the flag. Perfect information reveals camera condition only. Ties favour skipping a scan. The model describes a synthetic decision, with no claims about conscious experience.'
  ],
  exercise: 'Set self-check accuracy to 50% and then 100%. Which reference curve does the sorter follow each time? Change the scan cost until the condition signal no longer affects the decision.',
  run([fog, accuracy, diagnostic, cost]) {
    const labels = Array.from({length: 21}, (_, i) => 5 * i);
    // Each flag contributes its probability times the lower conditional cost.
    // Using joint masses avoids division when one flag is impossible.
    function policy(mix, sensitivity) {
      const flags = [
        [(1 - mix) * sensitivity, mix * (1 - sensitivity)],
        [(1 - mix) * (1 - sensitivity), mix * sensitivity]
      ];
      let total = 0, scans = 0;
      for (const [clear, mist] of flags) {
        const mass = clear + mist;
        const direct = 25 * mass;
        const scan = (cost + 4) * clear + (cost + 100 - accuracy) * mist;
        if (scan < direct - 1e-12) {
          scans += mass;
          total += scan;
        } else total += direct;
      }
      return {total, scans};
    }
    const q = fog / 100, t = diagnostic / 100;
    const own = policy(q, t);
    const pooled = policy(q, 0.5);
    const perfect = policy(q, 1);
    const gain = Math.max(0, pooled.total - own.total);
    const rate = (100 * own.scans).toFixed(2) + '%';
    const none = own.scans < 1e-10, all = own.scans > 1 - 1e-10;
    return {
      metrics: [
        ['Scan rate', rate, 'Share of parcels sent for a reading'],
        ['Expected cost', own.total.toFixed(2), 'Points per parcel with the self-check'],
        ['Value of the flag', gain.toFixed(2), 'Points saved per parcel vs pooled']
      ],
      verdict: all ? 'Read every label' : none ? 'Use the usual route without scanning' : 'Scan only when the camera appears clear',
      detail: 'Ignoring camera condition costs ' + pooled.total.toFixed(2) +
        ' points per parcel. With the self-check the sorter scans ' + rate +
        ' of parcels. Knowing the exact camera state would bring expected cost to ' +
        perfect.total.toFixed(2) + ' points.',
      labels,
      lines: [
        ['Self-check', labels.map(x => policy(x / 100, t).total)],
        ['Pooled', labels.map(x => policy(x / 100, 0.5).total)],
        ['Perfect check', labels.map(x => policy(x / 100, 1).total)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
