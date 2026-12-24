# Adaptieve intelligentie

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Kan een sorteermachine bepalen wanneer het zin heeft haar camera te gebruiken?

Een op de vier pakketten moet via een andere route. De machine kan direct de gewone route kiezen of betalen om het etiket te lezen. De camera beslaat soms. Een onvolmaakte zelftest geeft een aanwijzing over de leeskwaliteit.

[Open het lab](https://kimphuctran.github.io/adaptive-intelligence-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/adaptive-intelligence-lab/raw/refs/heads/master/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Adaptive intelligence as the regulation of accessible consequences: a contextual and causal account of cognitive self-modelling*  
Kim Phuc Tran · **In beoordeling**

[![Verwachte kosten bij verschillende cameracondities](preview.webp)](https://kimphuctran.github.io/adaptive-intelligence-lab/?lang=nl)

### Achtergrond van het onderzoek

Het onderzoek naar meetfouten en statistische monitoring begon in **2014**. Wat verandert er als iemand eerst de betrouwbaarheid van een waarneming kan beoordelen voordat die voor een extra meting betaalt?

## Een eerste experiment

Zet de nauwkeurigheid van de zelftest op 50% en daarna op 100%. Welke referentiecurve volgt de machine telkens? Verander de scankosten tot het signaal de beslissing niet meer beïnvloedt.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Scanpercentage | Verwachte kosten | Signaalwaarde | Interpretatie |
|---|---:|---:|---:|---|
| Selectief scannen | 58.00% | 17.82 | 7.18 | Scan alleen als de camera helder lijkt |
| Alle etiketten lezen | 100.00% | 10.20 | 0.00 | Alle etiketten lezen |
| Dure scans | 0.00% | 25.00 | 0.00 | Neem de gewone route zonder scan |

De camerastaat negeren kost 25.00 punten per pakket. Met de zelftest scant de machine 58.00% van de pakketten. Bij een exact bekende camerastaat bedragen de verwachte kosten 16.00 punten.

## Onderzoeksvraag en aannames

Adaptieve intelligentie omvat de keuze welke informatie op te zoeken. Een model van het eigen waarnemingsvermogen verandert hier de verwachte waarde van een nieuwe observatie, ook bij een vaste pakketmix.

```text
Scan if c + 100(1 − a) < 25   ·   Expected cost = Σ P(flag) × min(25, c + 100(1 − a))
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Beslagen camera’s | 0–100 % | 40 % |
| Leesnauwkeurigheid bij condens | 50–95 % | 58 % |
| Nauwkeurigheid zelftest | 50–100 % | 90 % |
| Scankosten | 0–30 pt | 6 pt |

Een verkeerde route kost 100 punten. Zonder scan kost de gewone route gemiddeld 25 punten. Een heldere camera leest 96% goed. De fouten zijn symmetrisch. Een optionele scan kost c punten en a is de verwachte leesnauwkeurigheid gegeven de zelftest.

De gratis zelftest herkent beide toestanden even vaak correct. De machine kent die kansen en de verdeling van de toestanden. De gezamenlijke regel negeert het signaal. Perfecte informatie onthult alleen de camerastaat. Bij gelijke kosten wordt niet gescand. Deze fictieve beslissing zegt niets over bewuste ervaring.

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

## Verwante experimenten in deze repository

- [Alarmkalibratie](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=nl) · Hoeveel bewijs is nodig om een onderhoudsalarm te installeren? [Broncode en aannames](https://github.com/kimphuctran/adaptive-intelligence-lab/tree/master/experiments/alarm-calibration-lab)  
  Bijbehorend manuscript · [*Risk-constrained design of machine-learning alarm policies under finite reference data*](https://github.com/kimphuctran/adaptive-intelligence-lab/tree/master/experiments/alarm-calibration-lab#related-manuscript)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
