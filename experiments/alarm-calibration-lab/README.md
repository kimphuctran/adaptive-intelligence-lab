# Alarm calibration lab

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## How much evidence does a maintenance alarm need before installation?

A plant compares several anomaly detectors. Each reports its highest score per shift. Choose a threshold that limits unnecessary inspections, even if the team picks its detector after seeing the reference data.

[Run this lab](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/) · [Download the standalone lab](https://github.com/kimphuctran/adaptive-intelligence-lab/raw/refs/heads/master/experiments/alarm-calibration-lab/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Risk-constrained design of machine-learning alarm policies under finite reference data*  
Kim Phuc Tran · **Under review**

[![Confidence that the false alarm limit holds in the interactive lab](preview.webp)](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/)

### Research origins

Kim Phuc Tran began studying statistical process monitoring and control charts in **2014**. This study examines how much evidence a finite sample of normal production provides about the false alarm rate of a selected detector.

## A first experiment

Compare one fixed model with twelve candidates on the same 200 shifts. Then shorten the reference to 80 shifts. How many more healthy shifts would support even the highest threshold?

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Largest valid rank | Confidence bound | Minimum shifts | Interpretation |
|---|---:|---:|---:|---|
| Screen 12 models | 3 | 97.19% | 107 | Use the 3rd highest score as the threshold |
| Short reference | None | 80.18% | 107 | No rank clears the confidence check |
| One fixed model | 5 | 97.35% | 59 | Use the 5th highest score as the threshold |

Rank 3 meets the 95% confidence target for a false alarm limit of 5% per healthy shift. Moving to rank 4 lowers the confidence bound to 89.14%.

## Research question and assumptions

This example isolates the effect of limited reference data on alarm design. It uses ranked shift maxima to study uncertainty across installations. It does not reproduce a sequential mixture detector or estimate how quickly faults will be found.

```text
X ∼ Binomial(n, α)   ·   C(r) = max(0, 1 − m × Pr[X < r])
```

| Input | Range | Initial value |
|---|---:|---:|
| Healthy shifts | 20–500  | 200  |
| False alarm limit | 1–10 % | 5 % |
| Candidate detectors | 1–30  | 12  |
| Required confidence | 90–99 % | 95 % |

For each of m fixed detectors, rank the maxima of n independent healthy shifts from high to low. Trigger once if the next maximum exceeds the rth score. Assume continuous scores and unchanged operating conditions. Within a shift, sensor readings may be dependent.

For one detector, X counts calibration scores above the population quantile at 1 − α. If X is below r, the installed false alarm probability exceeds α. The union bound gives simultaneous confidence C across calibration samples, even if detectors share data. Higher ranks lower the threshold. Drift or refitting after calibration can invalidate this calculation.

The numbers describe synthetic scenarios. This interactive example illustrates a research question. It provides no empirical estimates or evidence of real-world effectiveness.

## Run and verify

Save `index.html` and open it in a browser. All computations and exports run locally. No installation, account, internet connection or data upload is required after download.

With Node.js 18 or later, run the model checks and a sweep over the three presets and 81 combinations of control settings.

```bash
node model.test.js
node scenarios.test.js
```

The standalone page embeds the same calculation as `model.js`. After editing the model, use `node sync.js` to refresh the embedded copy. The README table and screenshot reflect the original settings.

[Explore the research software collection](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
