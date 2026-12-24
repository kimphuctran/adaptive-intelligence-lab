# Alarmkalibratie

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Hoeveel bewijs is nodig om een onderhoudsalarm te installeren?

Een fabriek vergelijkt anomaliedetectoren. Elke detector meldt de hoogste score per dienst. Kies een drempel die onnodige inspecties beperkt, zelfs als het team pas na inzage van de referentiegegevens een detector kiest.

[Open het lab](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/adaptive-intelligence-lab/raw/refs/heads/master/experiments/alarm-calibration-lab/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Risk-constrained design of machine-learning alarm policies under finite reference data*  
Kim Phuc Tran · **In beoordeling**

[![Vertrouwen dat de grens voor vals alarm wordt gerespecteerd](preview.webp)](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=nl)

### Achtergrond van het onderzoek

Sinds **2014** bestudeert Kim Phuc Tran statistische procesbewaking en regelkaarten. Wat zegt een eindige steekproef van normale productie over het percentage valse alarmen van de gekozen detector?

## Een eerste experiment

Vergelijk één vast model met twaalf kandidaten over dezelfde 200 diensten. Beperk de referentie daarna tot 80. Hoeveel extra storingsvrije diensten zijn nodig om zelfs de hoogste drempel te onderbouwen?

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Hoogste geldige rang | Betrouwbaarheidsgrens | Minimumaantal diensten | Interpretatie |
|---|---:|---:|---:|---|
| 12 modellen toetsen | 3 | 97.19% | 107 | Neem de score op rang 3 als drempel |
| Korte referentieperiode | Geen | 80.18% | 107 | Geen rang haalt de vereiste betrouwbaarheid |
| Eén vast model | 5 | 97.35% | 59 | Neem de score op rang 5 als drempel |

Rang 3 haalt het betrouwbaarheidsdoel van 95% bij een grens van 5% vals alarm per storingsvrije dienst. Op rang 4 daalt de betrouwbaarheidsgrens tot 89.14%.

## Onderzoeksvraag en aannames

Deze oefening isoleert de invloed van beperkte referentiegegevens op alarmontwerp. Gerangschikte maxima per dienst tonen de onzekerheid tussen installaties. De oefening bootst geen sequentiële mengseldetector na en schat de detectietijd niet.

```text
X ∼ Binomial(n, α)   ·   C(r) = max(0, 1 − m × Pr[X < r])
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Storingsvrije diensten | 20–500 | 200 |
| Grens voor vals alarm | 1–10 % | 5 % |
| Kandidaatdetectoren | 1–30 | 12 |
| Vereist vertrouwen | 90–99 % | 95 % |

Rangschik voor elk van de m vaste detectoren de maxima van n onafhankelijke storingsvrije diensten van hoog naar laag. Geef één alarm als het volgende maximum de score op rang r overschrijdt. Neem continue scores en stabiele omstandigheden aan. Metingen binnen één dienst mogen afhankelijk zijn.

Voor één detector telt X de kalibratiescores boven het populatiekwantiel 1 − α. Als X < r, overschrijdt de kans op vals alarm na installatie α. De uniegrens geeft gelijktijdige betrouwbaarheid C over kalibratiesteekproeven, ook bij gedeelde data. Hogere rangnummers verlagen de drempel. Drift of opnieuw fitten na kalibratie kan de berekening ongeldig maken.

De cijfers komen uit gesimuleerde scenario’s die een onderzoeksvraag illustreren. Ze zijn geen empirische schattingen en tonen de effectiviteit in de praktijk niet aan.

## Uitvoeren en controleren

Sla `index.html` op en open het bestand in een browser. Alle berekeningen en exports gebeuren lokaal. Na het downloaden zijn geen installatie, account, internetverbinding of gegevensupload nodig.

Gebruik Node.js 18 of hoger om het model, de drie voorbeeldscenario’s en de 81 parametercombinaties te controleren.

```bash
node model.test.js
node scenarios.test.js
```

De zelfstandige pagina bevat dezelfde berekening als `model.js`. Voer na een wijziging in het model `node sync.js` uit om de ingesloten versie bij te werken. De tabel en de schermafbeelding in de README tonen de oorspronkelijke instellingen.

[Bekijk de onderzoekssoftware](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
