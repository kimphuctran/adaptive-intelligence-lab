# Adaptive intelligence

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Can a sorter tell when its own camera is worth using?

One parcel in four needs a second route. A sorter can choose the usual route immediately or pay to read a label. Its camera sometimes fogs up. A fallible self-check gives the sorter a clue about its ability to read.

[Run this lab](https://kimphuctran.github.io/adaptive-intelligence-lab/) · [Download the standalone lab](https://github.com/kimphuctran/adaptive-intelligence-lab/raw/refs/heads/master/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Adaptive intelligence as the regulation of accessible consequences: a contextual and causal account of cognitive self-modelling*  
Kim Phuc Tran · **Under review**

[![Expected cost across camera conditions in the interactive lab](preview.webp)](https://kimphuctran.github.io/adaptive-intelligence-lab/)

### Research origins

Work on measurement error and statistical monitoring began in **2014**. The study asks what changes when a decision maker can assess the reliability of its own observations before paying for another measurement.

## A first experiment

Set self-check accuracy to 50% and then 100%. Which reference curve does the sorter follow each time? Change the scan cost until the condition signal no longer affects the decision.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Scan rate | Expected cost | Value of the flag | Interpretation |
|---|---:|---:|---:|---|
| Selective scanning | 58.00% | 17.82 | 7.18 | Scan only when the camera appears clear |
| Read every label | 100.00% | 10.20 | 0.00 | Read every label |
| Costly scans | 0.00% | 25.00 | 0.00 | Use the usual route without scanning |

Ignoring camera condition costs 25.00 points per parcel. With the self-check the sorter scans 58.00% of parcels. Knowing the exact camera state would bring expected cost to 16.00 points.

## Research question and assumptions

Adaptive intelligence involves choosing which information to seek. Here a model of the agent’s own sensing capacity changes the expected value of a new observation, even though the parcel mix stays fixed.

```text
Scan if c + 100(1 − a) < 25   ·   Expected cost = Σ P(flag) × min(25, c + 100(1 − a))
```

| Input | Range | Initial value |
|---|---:|---:|
| Fogged cameras | 0–100 % | 40 % |
| Read accuracy in fog | 50–95 % | 58 % |
| Self-check accuracy | 50–100 % | 90 % |
| Scan cost | 0–30 pts | 6 pts |

A wrong route costs 100 points. Without a scan the usual route costs 25 points on average. A clear camera reads correctly 96% of the time. Errors are symmetric across routes. The optional scan costs c points and a is the expected read accuracy given the self-check result.

The free self-check identifies each camera state with the same probability. The sorter knows these rates and the mix of conditions. The pooled policy ignores the flag. Perfect information reveals camera condition only. Ties favour skipping a scan. The model describes a synthetic decision, with no claims about conscious experience.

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

## Related experiments in this repository

- [Alarm calibration lab](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/) · How much evidence does a maintenance alarm need before installation? [Source and assumptions](https://github.com/kimphuctran/adaptive-intelligence-lab/tree/master/experiments/alarm-calibration-lab)  
  Related manuscript · [*Risk-constrained design of machine-learning alarm policies under finite reference data*](https://github.com/kimphuctran/adaptive-intelligence-lab/tree/master/experiments/alarm-calibration-lab#related-manuscript)

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
