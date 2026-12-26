import { formatPrix, trierProduits, estTri } from "./outils.ts";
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