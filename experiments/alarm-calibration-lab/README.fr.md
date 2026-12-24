# Étalonnage des alarmes

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Combien de données faut-il avant d’installer une alarme de maintenance ?

Une usine compare plusieurs détecteurs d’anomalies. Chacun fournit son score maximal par poste. Choisissez un seuil qui limite les inspections inutiles, même si l’équipe choisit le détecteur après avoir vu les données de référence.

[Ouvrir le laboratoire](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/adaptive-intelligence-lab/raw/refs/heads/master/experiments/alarm-calibration-lab/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Risk-constrained design of machine-learning alarm policies under finite reference data*  
Kim Phuc Tran · **En cours d’évaluation**

[![Confiance dans le respect de la limite de fausses alarmes](preview.webp)](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=fr)

### Origine de la recherche

Depuis **2014**, Kim Phuc Tran étudie la surveillance statistique des procédés et les cartes de contrôle. Quelle information un échantillon fini de production normale apporte-t-il sur le taux de fausses alertes du détecteur choisi ?

## Première expérience

Comparez un modèle fixe et douze candidats sur les mêmes 200 postes, puis réduisez la référence à 80. Combien de postes sans défaut faut-il ajouter pour justifier même le seuil le plus haut ?

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Rang maximal valide | Borne de confiance | Minimum de postes | Interprétation |
|---|---:|---:|---:|---|
| Comparer 12 modèles | 3 | 97.19% | 107 | Choisir le score de rang 3 comme seuil |
| Référence courte | Aucun | 80.18% | 107 | Aucun rang n’atteint la confiance requise |
| Un modèle fixé à l’avance | 5 | 97.35% | 59 | Choisir le score de rang 5 comme seuil |

Le rang 3 atteint la confiance de 95 % pour une limite de 5 % de fausses alarmes par poste sans défaut. Au rang 4, la borne tombe à 89.14 %.

## Question de recherche et hypothèses

L’exercice isole l’effet d’un échantillon de référence limité. Le classement des maxima par poste permet d’étudier l’incertitude entre installations. L’exercice ne reproduit pas de détecteur séquentiel par mélange et n’estime pas le délai de détection.

```text
X ∼ Binomial(n, α)   ·   C(r) = max(0, 1 − m × Pr[X < r])
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Postes sans défaut | 20–500 | 200 |
| Limite de fausses alarmes | 1–10 % | 5 % |
| Détecteurs candidats | 1–30 | 12 |
| Confiance requise | 90–99 % | 95 % |

Pour chacun des m détecteurs fixés, classez par ordre décroissant les maxima de n postes indépendants sans défaut. Déclenchez une seule alarme si le maximum suivant dépasse le score de rang r. Les scores sont continus et les conditions stables. Les mesures d’un même poste peuvent être dépendantes.

Pour un détecteur, X compte les scores d’étalonnage supérieurs au quantile de population 1 − α. Si X < r, la probabilité de fausse alarme dépasse α. La borne de l’union fournit une confiance simultanée C sur les échantillons, même avec des données partagées. Un rang plus grand abaisse le seuil. Une dérive ou un réajustement ultérieur peut invalider le calcul.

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

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
