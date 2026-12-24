# Intelligence adaptative

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Une trieuse sait-elle quand il vaut la peine d’utiliser sa caméra ?

Un colis sur quatre exige un autre trajet. La trieuse peut suivre le trajet habituel ou payer pour lire l’étiquette. Sa caméra s’embue parfois. Un autocontrôle imparfait la renseigne sur sa capacité de lecture.

[Ouvrir le laboratoire](https://kimphuctran.github.io/adaptive-intelligence-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/adaptive-intelligence-lab/raw/refs/heads/master/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Adaptive intelligence as the regulation of accessible consequences: a contextual and causal account of cognitive self-modelling*  
Kim Phuc Tran · **En cours d’évaluation**

[![Coût attendu selon l’état de la caméra](preview.webp)](https://kimphuctran.github.io/adaptive-intelligence-lab/?lang=fr)

### Origine de la recherche

Les travaux sur l’erreur de mesure et la surveillance statistique remontent à **2014**. Que change la possibilité d’évaluer la fiabilité d’une observation avant d’en payer une autre ?

## Première expérience

Réglez la fiabilité de l’autocontrôle sur 50 %, puis 100 %. Quelle courbe de référence la trieuse suit-elle dans chaque cas ? Faites varier le coût jusqu’à ce que le signal n’influence plus la décision.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Taux de lecture | Coût attendu | Valeur du signal | Interprétation |
|---|---:|---:|---:|---|
| Lecture sélective | 58.00% | 17.82 | 7.18 | Lire seulement si la caméra semble nette |
| Lire toutes les étiquettes | 100.00% | 10.20 | 0.00 | Lire toutes les étiquettes |
| Lectures coûteuses | 0.00% | 25.00 | 0.00 | Prendre le trajet habituel sans lecture |

Ignorer l’état de la caméra coûte 25.00 points par colis. Avec l’autocontrôle, la trieuse lit 58.00 % des étiquettes. Connaître l’état exact ramènerait le coût attendu à 16.00 points.

## Question de recherche et hypothèses

L’intelligence adaptative implique de choisir les informations à rechercher. Ici, la façon dont l’agent modélise ses propres capacités de perception modifie la valeur attendue d’une observation, à répartition des colis constante.

```text
Scan if c + 100(1 − a) < 25   ·   Expected cost = Σ P(flag) × min(25, c + 100(1 − a))
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Caméras embuées | 0–100 % | 40 % |
| Précision avec buée | 50–95 % | 58 % |
| Fiabilité de l’autocontrôle | 50–100 % | 90 % |
| Coût de lecture | 0–30 pts | 6 pts |

Une erreur de trajet coûte 100 points. Sans lecture, le trajet habituel coûte en moyenne 25 points. Une caméra nette lit correctement dans 96 % des cas. Les erreurs sont symétriques. La lecture facultative coûte c points et a est sa précision attendue selon l’autocontrôle.

L’autocontrôle gratuit reconnaît les deux états avec la même probabilité. La trieuse connaît ces taux et la fréquence des états. La règle globale ignore le signal. L’information parfaite révèle uniquement l’état de la caméra. À égalité, la trieuse ne lit pas. Cette décision fictive ne dit rien sur l’expérience consciente.

Les chiffres proviennent de scénarios simulés qui illustrent une question de recherche. Ils ne constituent ni des estimations empiriques ni une preuve d’efficacité sur le terrain.

## Exécution et vérification

Enregistrez `index.html` et ouvrez-le dans un navigateur. Les calculs et les exports s’effectuent en local. Après téléchargement, aucune installation, connexion Internet, création de compte ou transmission de données n’est nécessaire.

Avec Node.js 18 ou une version ultérieure, vérifiez le modèle et testez les trois scénarios prédéfinis ainsi que les 81 combinaisons de paramètres.

```bash
node model.test.js
node scenarios.test.js
```

La page autonome reprend le calcul de `model.js`. Après toute modification du modèle, lancez `node sync.js` pour actualiser la copie intégrée. Le tableau et la capture d’écran du README correspondent aux paramètres initiaux.

[Parcourir les logiciels de recherche](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Expériences associées dans ce dépôt

- [Étalonnage des alarmes](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=fr) · Combien de données faut-il avant d’installer une alarme de maintenance ? [Code et hypothèses](https://github.com/kimphuctran/adaptive-intelligence-lab/tree/master/experiments/alarm-calibration-lab)  
  Manuscrit associé · [*Risk-constrained design of machine-learning alarm policies under finite reference data*](https://github.com/kimphuctran/adaptive-intelligence-lab/tree/master/experiments/alarm-calibration-lab#related-manuscript)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
