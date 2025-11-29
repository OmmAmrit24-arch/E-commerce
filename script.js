let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added!");
}

function showCart() {
  let box = document.getElementById("cart-items");
  if (!box) return;

  let total = 0;
  box.innerHTML = "";
  for (let i of cart) {
    box.innerHTML += `<p>${i.name} - $${i.price.toFixed(2)}</p>`;
    total += i.price;
  }
  const totalEl = document.getElementById("total");
  if (totalEl) {
    totalEl.innerText = "Total: $" + total.toFixed(2);
  }
}


  showCart();
    document.getElementById("checkout-btn").onclick = function () {
        alert("Proceeding to checkout!");
    document.getElementById("checkoutButton").onclick = function () {
  alert("Proceeding to checkout!");
};


let Cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add item
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added!");
}

// Show items in cart
function showCart() {
    let box = document.getElementById("cart-items");
    if (!box) return;

    let total = 0;
    box.innerHTML = "";

    cart.forEach((item, index) => {
        box.innerHTML += `
                ${item.name} - $${item.price}
                <button onclick="removeFromCart(${index})">Remove</button>
            </p>
        `;
        total += item.price;
    });

    document.getElementById("total").innerText = "Total: $" + total;
}

// Remove item
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

showCart();
}
