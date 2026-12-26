import type { LignePanier, Produit, Tri } from "./types.ts";
import type { Produit, Tri } from "./types.ts";
const formateur = new Intl.NumberFormat("fr-SN", {
  style: "currency",
  currency: "XOF",
});

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}
const choixTri = trouver<HTMLSelectElement>("#tri");

let tri: Tri = "aucun";
choixTri.addEventListener("change", () => {
  const valeur = choixTri.value;

  if (estTri(valeur)) {
    tri = valeur;
    afficherCatalogue();
  }
});
export function panierVersTexte(panier: LignePanier[]): string {
  return JSON.stringify(panier.map((l) => ({ id: l.produit.id, quantite: l.quantite })));
}

export function texteVersPanier(texte: string | null, catalogue: Produit[]): LignePanier[] {
  if (texte === null) return [];
  let donnees: unknown;
  try {
    donnees = JSON.parse(texte);
  } catch {
    return [];
  }
  if (!Array.isArray(donnees)) return [];

  const liste: unknown[] = donnees;
  const lignes: LignePanier[] = [];
  for (const element of liste) {
    if (typeof element !== "object" || element === null) continue;
    if (!("id" in element) || !("quantite" in element)) continue;
    const { id, quantite } = element;
    if (typeof quantite !== "number" || !Number.isInteger(quantite) || quantite < 1) continue;
    const produit = catalogue.find((p) => p.id === id);
    if (!produit || produit.stock === 0 || lignes.some((l) => l.produit.id === id)) continue;
    lignes.push({ produit, quantite: Math.min(quantite, produit.stock) });
  }
  return lignes;
}