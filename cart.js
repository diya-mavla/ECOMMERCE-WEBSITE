
let cart = JSON.parse(localStorage.getItem("cart1")) || [];

function loadCart() {
    const container = document.getElementById("cartItems");
    const subtotalText = document.getElementById("cartSubtotal");

    container.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
        container.innerHTML = "<h2>No items in cart</h2>";
        subtotalText.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {
        subtotal += item.price * item.qty;

        container.innerHTML += `
            <div class="item">
                <img src="${item.image}" alt="">
                <h3>${item.title}</h3>
                <p>Price: ₹${item.price}</p>

                <div class="qtyBox">
                    <button class="qtyBtn" onclick="changeQty(${index}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button class="qtyBtn" onclick="changeQty(${index}, +1)">+</button>
                </div>

                <button class="removeBtn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    subtotalText.textContent = subtotal;
}

// CHANGE QUANTITY
function changeQty(index, change) {
    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}

// REMOVE ITEM
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

// CLEAR CART
function clearCart() {
    cart = [];
    saveCart();
}

// SAVE → REFRESH PAGE
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// INITIAL LOAD
loadCart();
