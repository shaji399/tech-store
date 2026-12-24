// cart.js - shopping cart logic (Name: Ali Khan | Reg No: 241001)
let cart = JSON.parse(localStorage.getItem("cart")) || [];   // [{ id, qty }, ...]
const money = (n) => "Rs. " + n.toLocaleString();
const findProduct = (id) => products.find(p => p.id === id);

// 1. Show all products as cards
function showProducts() {
  const area = document.getElementById("products");
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product";
    card.innerHTML = `<img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4><p class="price">${money(p.price)}</p>`;
    const btn = document.createElement("button");
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(p.id));
    card.appendChild(btn);
    area.appendChild(card);
  });
}
// 2. Add one item (or increase its quantity)
function addToCart(id) {
  const line = cart.find(item => item.id === id);
  if (line) line.qty++;
  else cart.push({ id: id, qty: 1 });
  saveAndShow();
}
function changeQty(id, step) {
  const line = cart.find(item => item.id === id);
  line.qty += step;
  if (line.qty <= 0) cart = cart.filter(item => item.id !== id);
  saveAndShow();
}
function saveAndShow() {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}
// 3. Draw the cart table, the total and the badge
function showCart() {
  const body = document.getElementById("cartBody");
  body.innerHTML = "";
  let total = 0, count = 0;
  cart.forEach(item => {
    const p = findProduct(item.id);
    const amount = p.price * item.qty;
    total += amount;
    count += item.qty;
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${p.name}</td>
      <td class="qty"><button>−</button> ${item.qty} <button>+</button></td>
      <td>${money(amount)}</td><td><button class="remove">✕</button></td>`;
    const [minus, plus] = tr.querySelectorAll(".qty button");
    minus.addEventListener("click", () => changeQty(item.id, -1));
    plus.addEventListener("click", () => changeQty(item.id, +1));
    tr.querySelector(".remove").addEventListener("click", () => changeQty(item.id, -item.qty));
    body.appendChild(tr);
  });
  document.getElementById("total").textContent = money(total);
  document.getElementById("count").textContent = count;
  document.getElementById("empty").style.display = cart.length ? "none" : "block";
}
document.getElementById("clear").addEventListener("click", () => { cart = []; saveAndShow(); });
document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) { alert("Your cart is empty."); return; }
  alert("Thank you! Your order total is " + document.getElementById("total").textContent);
});
showProducts();
showCart();
