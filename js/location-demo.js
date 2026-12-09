import { formatPrice, readCart, saveCart } from "./cart.js";

const dates = document.querySelector("#form-dates");
const start = document.querySelector("#date_debut");
const end = document.querySelector("#date_fin");
const status = document.querySelector("#message-location");
const add = document.querySelector("#ajouter-panier");
let selection;

dates.addEventListener("input", () => {
    end.min = start.value;
    selection = undefined;
    add.disabled = true;
    status.textContent = "";
});
dates.addEventListener("submit", event => {
    event.preventDefault();
    const days = (end.valueAsNumber - start.valueAsNumber) / 86_400_000 + 1;
    if (!Number.isInteger(days) || days < 1) return;
    selection = { id: dates.dataset.produit, start: start.value, end: end.value, days };
    status.textContent = days + " j · " + formatPrice.format(days * Number(dates.dataset.prix)) +
        " (estimation, dates de début et de fin incluses).";
    add.disabled = false;
});
document.querySelector("#ajout-demo").addEventListener("submit", event => {
    event.preventDefault();
    if (!selection) return;
    const cart = readCart();
    if (!cart.some(item => item.id === selection.id && item.start === selection.start && item.end === selection.end)) {
        cart.push(selection);
        saveCart(cart);
    }
    location.href = "./panier.html";
});
document.querySelector("#bouton-avis").addEventListener("click", () => {
    document.querySelector("#section-avis").classList.toggle("cache");
});
