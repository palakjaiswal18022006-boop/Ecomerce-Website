let cart = [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    document.getElementById("cart-count").innerText = cart.length;

    alert(name + " added to cart!");
}
function searchCategory() {

    let search = document.getElementById("search-input").value.toLowerCase().trim();

    let sections = document.querySelectorAll(".products");

    sections.forEach(function(section) {
        section.style.display = "none";
    });
    

    if (search.includes("women")) {
        document.getElementById("women").style.display = "block";
    }
    else if (search.includes("men")) {
        document.getElementById("men").style.display = "block";
    }
    else if (search.includes("kid")) {
        document.getElementById("kids").style.display = "block";
    }
    else if (search.includes("electronic")) {
        document.getElementById("electronics").style.display = "block";
    }
    else if (search.includes("beauty") || search.includes("makeup")) {
        document.getElementById("beauty").style.display = "block";
    }
    else {
        alert("Category not found!");
    }
}

function showCart() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = 0;
    let message = "Your Shopping Cart:\n";

    cart.forEach(function(item) {
        message += item.name + " - ₹" + item.price + "\n";
        total += item.price;
    });

    message += "\nTotal Amount: ₹" + total;

    alert(message);
}
function searchCategory() {

    let search = document.getElementById("search-input").value.toLowerCase().trim();

    if (search.includes("women")) {
        window.location.href = "Women.html";
    }
    else if (search.includes("men")) {
        window.location.href = "Men.html";
    }
    else if (search.includes("kids")) {
        window.location.href = "Kids.html";
    }
    else if (search.includes("electronics")) {
        window.location.href = "Electronics.html";
    }
    else if (search.includes("beauty")) {
        window.location.href = "Beauty.html";
    }
    else {
        alert("Category not found!");
    }
}
// Add to Cart

function addToCart(name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = {
        name: name,
        price: price,
        image: image
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added Successfully!");

    updateCartCount();
}


// Display Cart

function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cart-items");

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(product, index) {

        cartItems.innerHTML += `
            <div>
                <img src="${product.image}" width="120">

                <h3>${product.name}</h3>

                <p>Price: ₹${product.price}</p>

                <button onclick="removeProduct(${index})">
                    Remove
                </button>
            </div>
            <hr>
        `;

        total += Number(product.price);
    });

    document.getElementById("total").innerHTML =
        "Total Amount: ₹" + total;
}


// Remove Product

function removeProduct(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// Cart Count

function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartButton = document.getElementById("cart-count");

    if (cartButton) {
        cartButton.innerHTML = "Cart (" + cart.length + ")";
    }
}


// Sign In

function registerUser(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let contact = document.getElementById("contact").value;
    let address = document.getElementById("address").value;

    alert("Welcome " + name + "! Registration Successful.");

}
