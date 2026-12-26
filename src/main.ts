import { formatPrix, trierProduits, estTri, panierVersTexte, texteVersPanier } from "./outils.ts";
import {
  ajouterAuPanier,
  retirerDuPanier,
  nombreArticles,
  totalPanier,
  changerQuantite
} from "./panier.ts";
const formulaire = trouver<HTMLFormElement>("#formulaire-promo");
const champCode = trouver<HTMLInputElement>("#code");
const messagePromo = trouver<HTMLParagraphElement>("#message-promo");
const zoneSousTotal = trouver<HTMLSpanElement>("#sous-total");
const zoneRemise = trouver<HTMLSpanElement>("#remise");
const zoneLivraison = trouver<HTMLSpanElement>("#livraison");
let codeApplique = "";
function trouver<T extends HTMLElement>(selecteur: string): T {
  const element = document.querySelector<T>(selecteur);
  if (!element) {
    throw new Error(`Élément ${selecteur} introuvable : vérifiez index.html`);
  }
  return element;
}

const zoneCatalogue = trouver<HTMLDivElement>("#catalogue");
const listePanier = trouver<HTMLUListElement>("#lignes-panier");
const zoneTotal = trouver<HTMLElement>("#total");
const compteur = trouver<HTMLSpanElement>("#compteur");
const champRecherche = trouver<HTMLInputElement>("#recherche");
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");
const panierVide = trouver<HTMLParagraphElement>("#panier-vide");
const boutonVider = trouver<HTMLButtonElement>("#vider");
const CLE_PANIER = "boutique-panier";
let panier: LignePanier[] = texteVersPanier(localStorage.getItem(CLE_PANIER), catalogue);

function creerCarte(produit: Produit): HTMLElement {
  const carte = document.createElement("article");
  carte.className = "carte";

  const titre = document.createElement("h3");
  titre.textContent = produit.nom;

  const prix = document.createElement("p");
  prix.className = "prix";
  prix.textContent = formatPrix(produit.prix);

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Ajouter au panier";

  if (produit.stock === 0) {
    bouton.textContent = "Épuisé";
    bouton.disabled = true;
  }

  function majPanier(nouveau: LignePanier[]): void {
  panier = nouveau;
  localStorage.setItem(CLE_PANIER, panierVersTexte(panier));
  afficherPanier();
  afficherCatalogue();
}

function produitsAffiches(): Produit[] {
  const texte = champRecherche.value.trim().toLowerCase();
  const categorie = filtreCategorie.value;

  return catalogue.filter(
    (p) =>
      (categorie === "toutes" || p.categorie === categorie) &&
      p.nom.toLowerCase().includes(texte)
  );
}

function afficherCatalogue(): void {
  const produits = produitsAffiches();

  if (produits.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucun produit ne correspond à votre recherche.";
    zoneCatalogue.replaceChildren(message);
    return;
  }

  zoneCatalogue.replaceChildren(...produits.map((p) => creerCarte(p)));
}

function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const element = document.createElement("li");
  element.textContent = `${ligne.quantite} x ${ligne.produit.nom} : ${formatPrix(
    ligne.produit.prix * ligne.quantite
  )} `;

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Retirer";
  bouton.addEventListener("click", () => {
    majPanier(retirerDuPanier(panier, ligne.produit.id));
  });

  element.append(bouton);
  return element;
}

function afficherPanier(): void {
  listePanier.replaceChildren(...panier.map((l) => creerLignePanier(l)));
  zoneTotal.textContent = formatPrix(totalPanier(panier));
  compteur.textContent = String(nombreArticles(panier));
  panierVide.hidden = panier.length > 0;
  boutonVider.disabled = panier.length === 0;
}

champRecherche.addEventListener("input", afficherCatalogue);
filtreCategorie.addEventListener("change", afficherCatalogue);
boutonVider.addEventListener("click", () => {
  if (confirm("Vider le panier ?")) majPanier([]);
});

afficherCatalogue();
afficherPanier();