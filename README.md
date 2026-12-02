# Portfolio BTS SIO SISR · Aness Khenichil

Site : **https://aness-khenichil.github.io** · version anglaise : **https://aness-khenichil.github.io/?lang=en**

Portfolio de l'épreuve E5 du BTS SIO (option SISR), en français et en anglais : compétences du Bloc 1, réalisations professionnelles avec fiches détaillées, tableau de synthèse, veille technologique avec fil RSS automatique, certifications et parcours.

## Contenu du dépôt

| Chemin | Rôle |
| --- | --- |
| `index.html` | Page principale (textes fixes en français et en anglais) |
| `assets/js/data.js` | **Contenu bilingue** : compétences, réalisations, textes de l'interface |
| `assets/js/main.js` | Interactions : langue, thème, fiches, filtres, tableau, veille, animations |
| `assets/js/terminal.js` | Terminal interactif de l'accueil |
| `assets/css/style.css` | Style du site (thème sombre et clair) |
| `projets/` | Présentations des projets (Active Directory, StratAdvise), en français et en anglais |
| `documents/` | CV (français et anglais), tableau de synthèse E5, certificats Cisco |
| `images/` | Captures des projets, certificats, icône et image de partage |
| `veille.json` | Articles du fil de veille, mis à jour automatiquement |
| `scripts/veille.py` | Récupère les flux RSS de veille (lancé par GitHub Actions) |
| `scripts/tableau.py` | Remplit le tableau de synthèse et génère le PDF |
| `scripts/build_pdf.js` | Génère les deux CV en PDF à partir de `documents/cv.html` et `documents/cv-en.html` |
| `scripts/domaine.py` | Change l'adresse du site partout en une seule commande |

## Modifier le contenu

**Un texte de la page** : dans `index.html`, chaque texte existe en deux versions côte à côte :

```html
<span data-l="fr">Texte en français</span><span data-l="en">English text</span>
```

Modifier les deux.

**Une réalisation** : modifier la liste `REALISATIONS` dans `assets/js/data.js` (valeurs `fr` et `en`), puis la liste correspondante dans `scripts/tableau.py`, et lancer :

```bash
python3 scripts/tableau.py
```

**Le CV** : modifier `documents/cv.html` (français) et `documents/cv-en.html` (anglais), puis lancer :

```bash
node scripts/build_pdf.js
```

**La veille** : rien à faire, le fil se met à jour tout seul. Pour forcer une mise à jour : onglet *Actions* → *Veille RSS* → *Run workflow*.

## Changer l'adresse du site

Après avoir acheté un nom de domaine (ou renommé le dépôt), lancer par exemple :

```bash
python3 scripts/domaine.py anesskhenichil.fr
```

Le script remplace l'adresse dans toutes les pages, le CV, le tableau E5 et le plan du site, puis régénère les PDF.
