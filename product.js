const products = [
    { id: 1, name: "Leather Sneaker", price: 150, img: "images/ls.jpg", desc: "Leather shoes are soft and lightweight, yet durable. People with health problems such as spurs, hallux valgus, excessive sweating or simply joints appreciate leather shoes, which are extremely comfortable." },
    { id: 2, name: "Canvas Shoe", price: 120, img: "images/cs.jpg", desc: "These shoes are gaining popularity among students and children. As the name indicates the shoes are made with upper of canvas and with rubber sole by vulcanization process" },
    { id: 3, name: "Football Shoes", price: 200, img: "images/fs.jpg", desc: "Football boots, also referred to as cleats or soccer shoes in North America, are specialized footwear designed primarily for use in association football and also frequently used in rugby football." },
    { id: 4, name: "Running Shoe", price: 140, img: "images/rs.jpg", desc: "Running shoes tend to be lighter in weight but heavier in cushioning, especially for the heel and the toe. Since running is a more intense sport, runners tend to exert more energy." },
    { id: 5, name: "Lightweight Shoe", price: 110, img: "images/lws.jpg", desc: "Lightweight shoes are footwear of all types that use quality, lightweight materials that can cushion without adding too many extra ounces. " },
    { id: 6, name: "Flex Runner", price: 180, img: "images/fr.jpg", desc: "Designed for getting into fun fast, the Flex Runner 4 is easy to pull on. Its bootie-like design is flexible with stretchy straps that secure kids' fit. Flex grooves in the outsole allow little feet to move naturally, helping kiddos find their footing" },
    { id: 7, name: "Classic Sneaker", price: 160, img: "images/cs.jpg", desc: "A classic runner can refer to a style of shoe or a type of rug, both of which are designed for a blend of timeless appeal and everyday function. As a shoe, it is often a versatile, comfortable running" },
    { id: 8, name: "High-top Shoe", price: 130, img: "images/ht.jpg", desc: "A high top is a type of shoe that extends above the ankle, offering additional ankle support and a distinct style. Originally developed for sports like basketball, they are now also a popular streetwear staple. " },
    { id: 9, name: "Sport Trainer", price: 190, img: "images/st.jpg", desc: "They are kind-of a hybrid of a running shoe and a court shoe. This class of footwear is suitable for general weightlifting, a variety of fitness classes, some casual sport participation, PE/Gym Class, and overall use at the health/fitness club." }
];
(function () {

    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get("id"));

    const root = document.getElementById("root");

    const product = products.find(p => p.id === productId);

    if (!product) {
        root.innerHTML = "<h2>Product Not Found</h2>";
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart1")) || [];

    let existing = cart.find(i => i.id === product.id);
    let initialQty = existing ? existing.qty : 1;

    root.innerHTML = `
        <div class="product-box">
            <img src="${product.img}">
            <div>
                <h2>${product.name}</h2>

                <h3>Price: $<span id="price">${product.price * initialQty}</span></h3>

                <h4>Quantity:</h4>
                <input type="number" id="qty" min="1" value="${initialQty}"
                       style="width:70px;padding:5px;font-size:16px">

                <h6>${product.desc}</h6>

                <br><br>
                 <button class="btn" id="indexbtn">Go To Home</button>
                
            </div>
        </div>
    `;

    function saveCart() {
        localStorage.setItem("cart1", JSON.stringify(cart));
    }

    
    document.getElementById("qty").oninput = () => {
        let q = parseInt(document.getElementById("qty").value);
        if (q < 1) q = 1;
        document.getElementById("price").textContent = product.price * q;
    };

    function addToCart(qty) {
        qty = parseInt(qty);
        if (qty < 1) qty = 1;

        let exist = cart.find(i => i.id === product.id);

        if (exist) exist.qty = qty;
        else cart.push({ ...product, qty: qty });

        saveCart();
    }

    // document.getElementById("addBtn").onclick = () => {
    //     addToCart(document.getElementById("qty").value);
    //     alert("Added to cart!");
    // };

    // document.getElementById("indexbtn").onclick = () => {
    //     addToCart(document.getElementById("qty").value);
    //     window.location.href = "index.html";
    // 
    document.getElementById("indexbtn").onclick = () => {
    addToCart(document.getElementById("qty").value);

    // Show success message
    document.body.insertAdjacentHTML("afterbegin", `
        <div id="successBox" 
            style="
            position:fixed;top:20px;left:50%;transform:translateX(-50%);
            background:#4CAF50;color:white;padding:15px 25px;
            font-size:18px;border-radius:5px;z-index:9999;
            box-shadow:0 2px 10px rgba(0,0,0,0.2);">
            ✔ Your order is successfully placed!
        </div>
    `);

    // Hide after 2 seconds and redirect
    setTimeout(() => {
        document.getElementById("successBox").remove();
        window.location.href = "index.html";
    }, 1500);
};


    // document.getElementById("cartbtn").onclick = () => {
    //     window.location.href = "cart.html";
    // };

})();
