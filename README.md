# Les Petits Plats

Application Next.js réalisée dans le cadre du projet "Les Petits Plats".

Le code source de l'application se trouve dans le dossier `les-petits-plats/`.

## Fonctionnalités

- page d'accueil avec bannière, recherche principale et grille de recettes
- filtres avancés par ingrédients, appareils et ustensiles
- tags cumulables avec synchronisation dans l'URL
- recherche insensible aux accents
- pages détail recette
- page `404` personnalisée

## Stack

- Next.js 16
- React
- CSS Modules

## Lancer le projet

Depuis le dossier `les-petits-plats/` :

```bash
npm install
npm run dev
```

Application disponible sur `http://localhost:3000`.

## Scripts utiles

```bash
npm run dev
npm run lint
npm run build
```

## Structure

```text
OpC_05_LesPetitsPlats/
├─ README.md
└─ les-petits-plats/
   ├─ app/
   ├─ components/
   ├─ data/
   ├─ lib/
   ├─ public/
   └─ package.json
```

## Points techniques

- la recherche principale est gérée via un provider partagé
- les filtres avancés sont dérivés des recettes actuellement visibles
- les critères de tags sont persistés dans les query params
- les utilitaires de recherche communs sont centralisés dans `lib/recipeSearch.js`

## Vérification

Le lint du projet passe avec :

```bash
npm run lint
```
