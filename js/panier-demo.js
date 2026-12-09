import { formatPrice, readCart, saveCart } from "./cart.js";
import { products } from "./produits-demo.js";

const container = document.querySelector("#panier-demo");
const cart = readCart();
const dates = new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC" });
let total = 0;

function render() {
    total = 0;
    container.replaceChildren();
    cart.forEach((item, index) => {
        const product = products.find(entry => entry.id === item.id);
        if (!product || !Number.isInteger(item.days) || item.days < 1) return;
        const price = item.days * product.prix;
        total += price;
        const card = document.createElement("article");
        card.className = "carte";
        card.innerHTML = '<div class="carte-image"><img alt=""></div><div class="carte-contenu"><h2></h2><p></p><p class="prix"></p><div class="carte-bas"><button class="bouton-petit" type="button">Retirer</button></div></div>';
        card.querySelector("img").src = product.image;
        card.querySelector("h2").textContent = product.nom;
        const start = new Date(item.start);
        const end = new Date(item.end);
        if (Number.isFinite(+start) && Number.isFinite(+end)) {
            card.querySelector("p").textContent = "Du " + dates.format(start) + " au " + dates.format(end);
        }
        card.querySelector(".prix").textContent = formatPrice.format(price);
        card.querySelector("button").addEventListener("click", () => {
            cart.splice(index, 1);
            saveCart(cart);
            render();
        });
        container.append(card);
    });
    const summary = document.createElement("p");
    summary.textContent = container.children.length ?
        "Total estimé · " + formatPrice.format(total) + ". Aucune réservation transmise." :
        "Votre panier est vide.";
    container.append(summary);
}
render();
