const productsData = [
    { id: 1, name: "Огурец", price: 4, image: "img/cucumber.jpg" },
    { id: 2, name: "Процессор Intel", price: 250, image: "img/CPU.jpg" },
    { id: 3, name: "Красавчик", price: 3699, image: "img/Andrey.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsContainer = document.getElementById("products");
const cartPanel = document.getElementById("cart-panel");
const openCartBtn = document.getElementById("open-cart");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const closeModalBtn = document.getElementById("close-modal");
const checkoutForm = document.getElementById("checkout-form");
const orderMessage = document.getElementById("order-message");


function renderProducts() {
    productsContainer.innerHTML = "";
    productsData.forEach(product => {
        const productEl = document.createElement("div");
        productEl.classList.add("product-card");

        productEl.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price} ₽</p>
            </div>
            <button class="btn add-to-cart" data-id="${product.id}">В корзину</button>
        `;
        productsContainer.appendChild(productEl);
    });

    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

function addToCart(id) {
    const product = productsData.find(p => p.id === id);
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

function updateCart() {
    cartItemsList.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const li = document.createElement("li");
        li.innerHTML = `
            <span>${item.name}</span>
            <input type="number" class="cart-qty" data-id="${item.id}" min="1" value="${item.quantity}">
            <span>${(item.price * item.quantity).toFixed(2)} ₽</span>
            <button class="btn remove-item" data-id="${item.id}">Удалить</button>
        `;
        cartItemsList.appendChild(li);
    });

    cartTotal.textContent = total.toFixed(2) + " ₽";
    cartCount.textContent = count;

    document.querySelectorAll(".remove-item").forEach(btn => {
        btn.addEventListener("click", () => {
            removeFromCart(parseInt(btn.dataset.id));
        });
    });

    document.querySelectorAll(".cart-qty").forEach(input => {
        input.addEventListener("change", (e) => {
            const id = parseInt(input.dataset.id);
            let newQty = parseInt(e.target.value);
            if (isNaN(newQty) || newQty < 1) newQty = 1;
            const item = cart.find(p => p.id === id);
            if (item) item.quantity = newQty;
            updateCart();
        });
    });

    localStorage.setItem("cart", JSON.stringify(cart));
}


openCartBtn.addEventListener("click", () => {
    cartPanel.classList.add("open");
    cartPanel.setAttribute("aria-hidden", "false");
});

closeCartBtn.addEventListener("click", () => {
    cartPanel.classList.remove("open");
    cartPanel.setAttribute("aria-hidden", "true");
});

checkoutBtn.addEventListener("click", () => {
    checkoutModal.setAttribute("aria-hidden", "false");
});

closeModalBtn.addEventListener("click", () => {
    checkoutModal.setAttribute("aria-hidden", "true");
});


checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    orderMessage.textContent = "Заказ успешно создан!";
    cart = [];
    updateCart();
    setTimeout(() => {
        checkoutModal.setAttribute("aria-hidden", "true");
        orderMessage.textContent = "";
        checkoutForm.reset();
    }, 2000);
});

renderProducts();
updateCart();
