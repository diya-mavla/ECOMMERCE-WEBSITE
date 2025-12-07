const products = [
    { id: 1, name: "Leather Sneaker", price: 150, img: "images/ls.jpg" },
    { id: 2, name: "Canvas Shoe", price: 120, img: "images/cs.jpg" },
    { id: 3, name: "Football Shoes", price: 200, img: "images/fs.jpg" },
    { id: 4, name: "Running Shoe", price: 140, img: "images/rs.jpg" },
    { id: 5, name: "Lightweight Shoe", price: 110, img: "images/lws.jpg" },
    { id: 6, name: "Flex Runner", price: 180, img: "images/fr.jpg" },
    { id: 7, name: "Classic Sneaker", price: 160, img: "images/cs.jpg" },
    { id: 8, name: "High-top Shoe", price: 130, img: "images/ht.jpg" },
    { id: 9, name: "Sport Trainer", price: 190, img: "images/st.jpg" },
];



const productContainer = document.getElementById("productContainer");
const paginateSelect = document.getElementById("paginateSelect");
const sortSelect = document.getElementById("sortSelect");

function displayProducts() {

    let result = [...products]; 

   
    if (sortSelect.value === "low-high") result.sort((a, b) => a.price - b.price);
    if (sortSelect.value === "high-low") result.sort((a, b) => b.price - a.price);

    
    result = result.slice(0, parseInt(paginateSelect.value));

    productContainer.innerHTML = result.map(p => `
        <div class="product-card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>

            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="addToLiked(${p.id})">❤️ Like</button>
        </div>
    `).join("");
}

displayProducts();

paginateSelect.addEventListener("change", displayProducts);
sortSelect.addEventListener("change", displayProducts);



let cart = JSON.parse(localStorage.getItem("cart1")) || [];


function updateCartCount() {
    let badge = document.querySelector(".cart-count");
    if (badge) {
        badge.textContent = cart.length;
    }
}


function addToCart(id) {
    const item = products.find(p => p.id === id); 

    cart.push(item);                               
    localStorage.setItem("cart1", JSON.stringify(cart)); 
    updateCartCount();

    alert(item.name + " added to cart!");
}


updateCartCount();






let liked = JSON.parse(localStorage.getItem("likedList")) || [];

function addToLiked(id) {
    const item = products.find(p => p.id === id);

    if (!liked.some(i => i.id === id)) {
        liked.push(item);
        localStorage.setItem("likedList", JSON.stringify(liked));
        alert("Added to Liked!");
    } else {
        alert("Already liked!");
    }
}