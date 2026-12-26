import type { LignePanier, Produit } from "./types.ts";

export function quantiteDans(
  panier: LignePanier[],
  idProduit: number
): number {
  const ligne = panier.find(
    (ligne) => ligne.produit.id === idProduit
  );

  return ligne ? ligne.quantite : 0;
}

export function ajouterAuPanier(
  panier: LignePanier[],
  produit: Produit
): LignePanier[] {
  const quantiteActuelle = quantiteDans(panier, produit.id);

  if (quantiteActuelle >= produit.stock) {
    return panier;
  }

  const present = panier.some(
    (ligne) => ligne.produit.id === produit.id
  );

  if (!present) {
    return [...panier, { produit, quantite: 1 }];
  }

  return panier.map((ligne) =>
    ligne.produit.id === produit.id
      ? { ...ligne, quantite: ligne.quantite + 1 }
      : ligne
  );
}

export function retirerDuPanier(
  panier: LignePanier[],
  id: number
): LignePanier[] {
  return panier.filter((ligne) => ligne.produit.id !== id);
}

export function nombreArticles(
  panier: LignePanier[]
): number {
  return panier.reduce(
    (somme, ligne) => somme + ligne.quantite,
    0
  );
}

export function totalPanier(
  panier: LignePanier[]
): number {
  return panier.reduce(
    (somme, ligne) =>
      somme + ligne.produit.prix * ligne.quantite,
    0
  );
}
export function changerQuantite(
  panier: LignePanier[],
  idProduit: number,
  ecart: number
): LignePanier[] {
  return panier
    .map((ligne) =>
      ligne.produit.id === idProduit
        ? {
            ...ligne,
            quantite: Math.min(
              ligne.produit.stock,
              ligne.quantite + ecart
            ),
          }
        : ligne
    )
    .filter((ligne) => ligne.quantite > 0);
}
export const CODE_PROMO = "TERANGA10";
export const TAUX_REMISE = 0.1;
export const SEUIL_LIVRAISON_OFFERTE = 30000;
export const FRAIS_LIVRAISON = 2000;

export function codeValide(code: string): boolean {
  return code.trim().toUpperCase() === CODE_PROMO;
}

export function resumeCommande(panier: LignePanier[], code: string): Resume {
  const sousTotal = totalPanier(panier);
  const remise = codeValide(code) ? Math.round(sousTotal * TAUX_REMISE) : 0;
  const apresRemise = sousTotal - remise;
  const livraison =
    panier.length === 0 || apresRemise >= SEUIL_LIVRAISON_OFFERTE ? 0 : FRAIS_LIVRAISON;
  return { sousTotal, remise, livraison, total: apresRemise + livraison };
}
formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  const valide = codeValide(champCode.value);
  codeApplique = valide ? champCode.value : "";
  messagePromo.textContent = valide
    ? "Code TERANGA10 appliqué : 10 % de remise."
    : "Code inconnu.";
  afficherPanier();
});