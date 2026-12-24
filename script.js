"use strict";

// Navigation mobile : le menu se ferme lorsqu'un lien est sélectionné.
const menu = document.querySelector(".menu-button");
const navigation = document.querySelector("#navigation");
function fermerMenu() {
  navigation.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  const ouvert = navigation.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(ouvert));
});
navigation.querySelectorAll("a").forEach(lien => lien.addEventListener("click", fermerMenu));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") fermerMenu();
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) fermerMenu();
});

// Filtres des réalisations. Un projet peut appartenir à plusieurs catégories.
const filtres = document.querySelectorAll("[data-filter]");
const projets = document.querySelectorAll("[data-category]");
filtres.forEach(filtre => {
  filtre.addEventListener("click", () => {
    const categorie = filtre.dataset.filter;
    filtres.forEach(el => {
      const actif = el === filtre;
      el.classList.toggle("active", actif);
      el.setAttribute("aria-pressed", String(actif));
    });
    projets.forEach(projet => {
      const visible = categorie === "tous" || projet.dataset.category.split(" ").includes(categorie);
      projet.hidden = !visible;
    });
  });
});
