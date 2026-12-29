# Portfolio – Mohammed Amine El Marasy

Site personnel qui présente mon parcours, mes compétences et mes projets de développeur web.

**Site en ligne :** https://elmarasyamine.github.io/portfolio/

## Technologies

- HTML5 sémantique
- CSS3 : variables, Flexbox, Grid, media queries (mobile d'abord)
- JavaScript, sans framework ni bibliothèque
- Google Fonts : Bricolage Grotesque et Spline Sans Mono

## Fonctionnalités

- Menu burger sur mobile
- Mode sombre / clair, avec mémorisation du choix
- Projets chargés depuis un tableau JavaScript et filtrables par catégorie
- Validation du formulaire de contact
- Animations au défilement (Intersection Observer)
- Bouton « retour en haut de page »

Le site n'a pas de serveur : le formulaire ouvre la messagerie du visiteur avec le message déjà rempli.

## Design

Le ticket de l'accueil rappelle ma première application, une caisse pour café et restaurant.
Les images des projets sont des illustrations créées pour ce site, pas des captures d'écran.

## Structure

```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── images/
└── README.md
```

## Utilisation

Ouvrir `index.html` dans un navigateur. Les projets et les liens GitHub et LinkedIn se modifient au début de `js/script.js`.

## Tests

- HTML et CSS validés avec l'outil du W3C (Nu Html Checker)
- Affichage et interactions testés dans Firefox et dans un navigateur Chromium, sur mobile, tablette et ordinateur
- Navigation au clavier et contrastes vérifiés

## Publication

Le site est publié avec GitHub Pages, depuis la branche `main`.
