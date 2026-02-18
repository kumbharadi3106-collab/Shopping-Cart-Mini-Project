var total = 0;
var cart = [];
var products = [
    { id: 1, name: "Wireless Headphones", price: 6599,  desc: "High quality sound with noise cancellation", img: "https://avstore.in/cdn/shop/files/3.AVStore-Edifier-STAX3-Wireless-Over-Ear-Headphones-Front-Side-View.jpg?v=1701003402&width=2000" },
    { id: 2, name: "Smart Watch",         price: 16999, desc: "Track your fitness and stay connected",       img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ90-nd1nP2eVt2xIh-sGzTuwpdH-hK28GX7A&s" },
    { id: 3, name: "Laptop Stand",        price: 3299,  desc: "Ergonomic aluminum laptop stand",            img: "https://media.wired.com/photos/68672695d92d090a11510f3e/4:3/w_1064,h_798,c_limit/Laptop%20Stands.png" },
    { id: 4, name: "USB-C Hub",           price: 4199,  desc: "7-in-1 connectivity hub",                    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlsf41a_ZBqt4W2Ihp35OvCCOacjEDPpNZaw&s" },
    { id: 5, name: "Wireless Mouse",      price: 2499,  desc: "Ergonomic wireless mouse",                   img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZqZkrVn0rkSTbmtHfMIH1sGRjVemSkLloiA&s" },
    { id: 6, name: "Keyboard",            price: 7499,  desc: "Mechanical keyboard with RGB lighting",      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdFQOgnwcDutLoWcSA4FCGalyNSzACH_chEw&s" }
];

function displayProducts() {
 var container = document.getElementById("products-container");
    var html = "";
    for (var i = 0; i < products.length; i++) {
        var p = products[i];
     html += '<div class="product-card">'
             +  '<img src="' + p.img + '" alt="' + p.name + '">'
             +  '<h3>' + p.name + '</h3>'
             +  '<p>' + p.desc + '</p>'
             +  '<div class="price">₹' + p.price + '</div>'
             +  '<button class="add-to-cart-btn" onclick="addToCart(' + p.id + ')">Add to Cart</button>'
             +  '</div>';
    }
    container.innerHTML = html;
}

function addToCart(id) {
    for (var i = 0; i < products.length; i++) {
        if (products[i].id == id) {
            cart.push(products[i]);
            total = total + products[i].price;
         alert(products[i].name + " added to cart!");
        }
    }
updateCart();
}

function updateCart() {
    var cartItems = document.getElementById("cart-items");
    var cartCount = document.getElementById("cart-count");
    var totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";
    for (var i = 0; i < cart.length; i++) {
        cartItems.innerHTML += '<div class="cart-item">'
                           + '<div class="cart-item-info"><h4>' + cart[i].name + '</h4><p>₹' + cart[i].price + '</p></div>'
                             + '<button class="remove-btn" onclick="removeFromCart(' + i + ')">Remove</button>'
                             + '</div>';
    }

    cartCount.innerText = cart.length;
    totalPrice.innerText = total;
}

function removeFromCart(index) {
    total = total - cart[index].price;
    cart.splice(index, 1);
    updateCart();
}
function toggleCart() {
    var modal = document.getElementById("cart-modal");
    if (modal.style.display == "block") {
        modal.style.display = "none";
    } else {
        modal.style.display = "block";
    }
}

function checkout() {
    if (cart.length == 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Thank you for your purchase! Total: ₹" + total);
    cart = [];
    total = 0;
    updateCart();
    toggleCart();
}

displayProducts();