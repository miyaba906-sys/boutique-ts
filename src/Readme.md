# boutique-ts

Mini-boutique en HTML et TypeScript, sans bibliothèque.

Atelier 1 du cours « Développement front React avec TypeScript ».

## Fonctionnalités

- Catalogue de six produits avec les prix en francs CFA
- Produit épuisé : bouton désactivé
- Ajout et retrait d'articles dans le panier
- Total et nombre d'articles mis à jour automatiquement
- Recherche par nom
- Filtre par catégorie, combiné avec la recherche

## Structure du projet

- `index.html` : la page
- `src/main.ts` : affichage et événements
- `src/types.ts` : types `Categorie`, `Produit` et `LignePanier`
- `src/catalogue.ts` : les produits
- `src/outils.ts` : format des prix
- `src/panier.ts` : calculs du panier
- `src/style.css` : présentation

## Installation

```bash
npm install
```

## Lancement

```bash
npm run dev
```

## Vérification

```bash
npm run build
```
## Partie 2

- Message « panier vide » et bouton « Vider le panier »
- Stock respecté
- Quantités modifiables avec + et -
- Tri par prix ou par nom
- Sous-total, remise et livraison (offerte dès 30 000 F après remise)
- Panier gardé après rechargement

## Auteure

Mariama Baylattou BA