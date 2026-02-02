// Cart array to store items
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Search functionality
document.getElementById('search').addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase();
    const products = document.querySelectorAll('.productd');
    products.forEach(product => {
        const name = product.querySelector('.product-name').textContent.toLowerCase();
        if (name.includes(searchTerm)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});

// Header logo click to redirect to restaurantinfo.html
document.getElementById('headerlogo').addEventListener('click', function () {
    window.location.href = 'restaurantinfo.html';
});

// Menu button click to redirect to menu.html
document.querySelector('.menubtn button').addEventListener('click', function () {
    window.location.href = 'menu.html';
});

// Function to rebind add to cart and review buttons after rendering
function bindProductButtons() {
    document.querySelectorAll('.product-review').forEach(review => {
        review.addEventListener('click', function () {
            const productName = this.closest('.productd').querySelector('.product-name').textContent;
            const newReview = prompt(`Add a review for ${productName}:`);
            if (newReview) {
                alert(`Review added for ${productName}: "${newReview}"`);
            }
        });
    });

    document.querySelectorAll('.add-btn').forEach(button => {
        button.addEventListener('click', function () {
            const product = this.closest('.productd');
            const name = product.querySelector('.product-name').textContent;
            const price = product.querySelector('.product-price').textContent;
            const image = product.querySelector('.product-img').src;
            const quantity = 1;
            const item = { name, price, image, quantity };

            cart.push(item);
            localStorage.setItem('cart', JSON.stringify(cart));

            const msg = document.createElement('div');
            msg.textContent = `${name} added to cart!`;
            msg.style.position = 'fixed';
            msg.style.top = '10px';
            msg.style.left = '50%';
            msg.style.transform = 'translateX(-50%)';
            msg.style.backgroundColor = '#4CAF50';
            msg.style.color = '#fff';
            msg.style.padding = '10px 20px';
            msg.style.borderRadius = '5px';
            msg.style.zIndex = '1000';
            document.body.appendChild(msg);

            setTimeout(() => {
                msg.remove();
            }, 2000);
        });
    });
}

// Footer icon functionalities
const footerIcons = document.querySelectorAll('.footer-icons a');
footerIcons.forEach(icon => {
    const iconClass = icon.querySelector('i').className;
    switch (iconClass) {
        case 'fas fa-home':
            break;
        case 'fas fa-phone':
            icon.addEventListener('click', function () {
                window.location.href = 'contact.html';
            });
            break;
        case 'fas fa-comment-dots':
            icon.addEventListener('click', function () {
                window.location.href = 'chat.html';
            });
            break;
        case 'fas fa-utensils':
            icon.addEventListener('click', function () {
                displayPopularFood();
            });
            break;
        case 'fas fa-shopping-cart':
            icon.addEventListener('click', function () {
                window.location.href = 'cart.html';
            });
            break;
    }
});

function displayPopularFood() {
    const products = document.querySelectorAll('.productd');
    let popularFoods = [];
    products.forEach(product => {
        const name = product.querySelector('.product-name').textContent;
        const review = parseFloat(product.querySelector('.product-review').textContent.replace('⭐', ''));
        popularFoods.push({ name, review });
    });
    popularFoods.sort((a, b) => b.review - a.review);
    const top3 = popularFoods.slice(0, 3);
    alert(`Popular Foods (based on reviews):\n${top3.map(item => `${item.name}: ⭐${item.review}`).join('\n')}`);
}

// Initial load to check cart
window.onload = function () {
    if (cart.length > 0) {
        const cartIcon = document.querySelector('.fa-shopping-cart');
        if (cartIcon) {
            cartIcon.closest('a').innerHTML += `<span style="color:red;">(${cart.length})</span>`;
        }
    }
};

// Product Data
const products = [
    { name: "MOMO", category: "Non-Veg", price: 350, rating: 4.5, description: "Delicious and crispy momos.", image: "image/momo.jpg" },
    { name: "Veg Chowmein", category: "Veg", price: 200, rating: 4.7, description: "Tasty vegetarian noodles.", image: "image/chowmein.jpg" },
    { name: "Chicken Biryani", category: "Non-Veg", price: 350, rating: 4.8, description: "Spiced rice with chicken.", image: "image/biryani.jpg" },
    { name: "Lassi", category: "Drink", price: 100, rating: 4.9, description: "Refreshing yogurt-based drink.", image: "image/lassi.jpg" },
    { name: "Paneer Tikka", category: "Veg", price: 300, rating: 4.2, description: "Grilled paneer with spices.", image: "image/paneer.jpg" },
    { name: "Cold Coffee", category: "Drink", price: 150, rating: 4.3, description: "Chilled coffee with cream.", image: "image/coldcoffee.jpg" },
    { name: "Miniral Water", category: "Drink", price: 30, rating: 3.1, description: "cold water ", image: "image/water.jpg" }
];

const categories = ["All", "Veg", "Non-Veg", "Drink", "Popular"];
const categoryContainer = document.getElementById("categoryContainer");
const productContainer = document.getElementById("productContainer");

// Create category buttons
categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.classList.add("category-button");
    btn.setAttribute("data-category", cat);
    categoryContainer.appendChild(btn);
});

function setActiveButton(clickedButton) {
    document.querySelectorAll(".category-button").forEach(btn => btn.classList.remove("active"));
    clickedButton.classList.add("active");
}

function displayProducts(filterCategory) {
    productContainer.innerHTML = "";

    const filtered = products.filter(p => {
        if (filterCategory === "All") return true;
        if (filterCategory === "Popular") return p.rating >= 4.5;
        return p.category === filterCategory;
    });

    filtered.forEach(product => {
        const html = `
        <div class="productd">
          <img src="${product.image}" alt="${product.name}" class="product-img" />
          <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">Rs. ${product.price}</p>
            <p class="product-desc">${product.description}</p>
            <p class="product-review rev">⭐ ${product.rating}</p>
            <button class="add-btn rev">+</button>
          </div>
        </div>`;
        productContainer.insertAdjacentHTML("beforeend", html);
    });

    bindProductButtons();
}

categoryContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("category-button")) {
        const category = e.target.getAttribute("data-category");
        setActiveButton(e.target);
        displayProducts(category);
    }
});

document.querySelector(".category-button").classList.add("active");
displayProducts("All");
