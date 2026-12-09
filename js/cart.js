export const formatPrice = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
const key = "locfit-demo-panier";

export function readCart() {
    try {
        const cart = JSON.parse(localStorage.getItem(key) ?? "[]");
        return Array.isArray(cart) ? cart : [];
    } catch {
        return [];
    }
}

export function saveCart(cart) {
    localStorage.setItem(key, JSON.stringify(cart));
}
