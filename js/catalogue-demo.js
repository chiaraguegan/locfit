const params = new URLSearchParams(location.search);
const normalize = text => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const query = params.get("q")?.trim() ?? "";
const category = params.get("categorie");
document.querySelector(".search input").value = query;

let matches = 0;
document.querySelectorAll(".produit").forEach(card => {
    const link = card.querySelector(".produit-lien");
    const visible = (!category || link.getAttribute("href") === "./produit-" + category + ".html") &&
        normalize(card.textContent).includes(normalize(query));
    card.hidden = !visible;
    matches += Number(visible);
});
document.querySelector("#resultats-vides").hidden = matches > 0;
