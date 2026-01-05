// products array
const products = [
    {
        id: 1,
        name: "Closeup shot of a female wearing a fashionable bracelet with charm pendants",
        price: 299.99,
        oldPrice: 249.99,
        image: "bracelet1.jpg", 
        description: "SLOONG Gold Pearl Bracelets for Women Trendy, 14K Real Gold Plated Dainty Stackable Snake Chain CZ Heart Pendant Bracelets, Layered Waterproof Jewelry Gift for Women Adjustable 6+2",
        features: ["Material: Copper", "Metal weight: 10 g", "Chain type: Cable Chain"],
        quantity: 1
    },
    {
        id: 2,
        name: "Sterling Silver Simulated Diamond Halo Ring",
        price: 358.99,
        image: "ring1.jpg",
        description: "Sterling Silver Simulated Pear-Shaped Diamond Halo Engagement Ring with Side Stones Promise Bridal Ring",
        features: ["Ring size: 6", "Material: Gemstone", "Gem type: Diamond"],
        quantity: 1
    },
    {
        id: 3,
        name: "1/2 CT. T.w. Lab-Grown Diamond Band in 14K Gold",
        price: 499.99,
        image: "ring3.jpg",
        description: "Lab Grown Diamond Ring: This diamond ring is made of 0.3 Ct. Tw. lab grown diamonds of D-E color grading with VS stone clarity set in 14K yellow gold. Ring Size: 9.",
        features: ["Ring size: 6", "Material: Gemstone", "Gem type: Diamond"],
        quantity: 1
    }
];

let cart = [];

document.addEventListener('DOMContentLoaded', function(){
    displayProducts();
    updateCartCount();

    // Add click event to cart icon
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.onclick = function(e) {
        e.preventDefault();
        showCartPage();
    };
        
    // Add checkout button event listener
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.onclick = function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            alert('Checkout functionality would be implemented here!');
        };
    }
});

function displayProducts(){
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    products.forEach(product => {
        // 1. Create the main card div
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        // 2. Create the image element
        const productImage = document.createElement('img');
        productImage.src = product.image;
        productImage.alt = product.name;
        productImage.className = 'product-image';

        // 3. Create the product name heading
        const productName = document.createElement('h3');
        productName.className = 'product-name';
        productName.textContent = product.name;

        // 4. Create the price paragraph
        const productPrice = document.createElement('p');
        productPrice.className = 'product-price';
        productPrice.textContent = `$${product.price.toFixed(2)}`;

        // 5. Create button container
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'product-buttons';

        // 6. Create Add to Cart button
        const addButton = document.createElement('button');
        addButton.className = 'add-to-cart-btn';
        addButton.textContent = 'Add to Cart';
        addButton.onclick = function() {
            addToCart(product.id);
        };
            
        // 7. Create View Details button
        const viewButton = document.createElement('button');
        viewButton.className = 'view-details-btn';
        viewButton.textContent = 'View Details';
        viewButton.onclick = function() {
            showProductDetails(product.id);
        };
            
        // 8. Create product info container
        const productInfo = document.createElement('div');
        productInfo.className = 'product-info';

        // 9. Put everything together
        buttonContainer.appendChild(addButton);
        buttonContainer.appendChild(viewButton);
        productInfo.appendChild(productName);
        productInfo.appendChild(productPrice);
        productInfo.appendChild(buttonContainer);
        productCard.appendChild(productImage);
        productCard.appendChild(productInfo);

        // 10. Add to container
        container.appendChild(productCard);
    });
};

function addToCart(productId) {
    // Find the product in the products array
    let product = null;

    // Find the product in the products array
    for (let i = 0; i < products.length; i++){
        if (products[i].id === productId){
            product = products[i];
            break;
        }
    }

    if (!product){
        alert("Product not found!");
        return;
    }

    // Check if product already in cart
    let foundItem = null;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            foundItem = cart[i];
            break;
        }
    }

    // After checking the entire cart...
    if (foundItem) {
        foundItem.quantity++;  // Increase quantity
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
        
    updateCartCount();
    alert('Product added to cart');
};

function showCartPage(){
    const cartPage = document.getElementById('cart-page');
    cartPage.style.display = 'block';

    displayCartItems();
    hideAllSections();
}

function displayCartItems(){
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartTotal = document.getElementById('cart-total');

    // Clear previous items
    cartItemsList.innerHTML = '';

    // Check if cart is empty
    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        cartTotal.style.display = 'none';
        return;
    }
        
    emptyCartMessage.style.display = 'none';
    cartTotal.style.display = 'block';

    let totalPrice = 0;
    
    // Create HTML for each cart item
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
            
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
            
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="changeQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="changeQuantity(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
            <div style="font-weight: bold; color: rgba(231, 76, 60, 1);">
                $${itemTotal.toFixed(2)}
            </div>
        `;
            
        cartItemsList.appendChild(cartItem);
    }); 

    // Update total price
    document.getElementById('total-price').textContent = `$${totalPrice.toFixed(2)}`;
}

// ADD THESE MISSING FUNCTIONS:
function changeQuantity(index, change) {
    if (cart[index]) {
        cart[index].quantity += change;
            
        // Remove item if quantity is 0 or less
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
            
        updateCartCount();
        displayCartItems(); // Refresh the cart display
    }
}

function removeFromCart(index) {
    if (cart[index]) {
        cart.splice(index, 1);
        updateCartCount();
        displayCartItems(); // Refresh the cart display
    }
}

function hideAllSections(){
    // Get all elements that might be showing
    const elementsToHide = [
        document.getElementById('product-details'),
        document.getElementById('products-container'),
        document.querySelector('.for-video'),
        document.querySelector('.categories-section')
    ];

    // Hide each element if it exists
    elementsToHide.forEach(element => {
        if (element) {
            element.style.display = 'none';
        }
    });

    // Hide ALL section-title elements (there are multiple)
    const allTitles = document.querySelectorAll('.section-title');
    allTitles.forEach(title => {
        // Don't hide the cart page title
        if (!title.closest('#cart-page')) {
            title.style.display = 'none';
        }
    });
}
    
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        let totalItems = 0;

        for (let i = 0; i < cart.length; i++) {
            totalItems += cart[i].quantity;
        }

        cartCountElement.textContent = totalItems;
    }
}

function showProductDetails(productId){
    // Find the product by ID using a simple for loop
    let product = null;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            product = products[i];
            break;
        }
    }   

    if (product === null) {
        alert("Product not found!");
        return;
    }

    const detailsContainer = document.getElementById('product-details');
    const productsContainer = document.getElementById('products-container');

    detailsContainer.innerHTML = `
    <div class="back-button">
        <button onclick="goBackToProducts()">← Back to Products</button>
    </div>
    <div class="product-detail-card">
        <div class="detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="detail-info">
            <h2>${product.name}</h2>
            <div class="detail-price">$${product.price.toFixed(2)}</div>
            <p class="detail-description">${product.description}</p>
            <div class="features">
                <ul>
                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            <div class="detail-buttons">
                <button class="detail-add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="buy-now-btn">Buy Now</button>
            </div>
        </div>
    </div>`;

    hideHomeSections();

    productsContainer.style.display = 'none';
    detailsContainer.style.display = 'block';
}

function hideHomeSections() {
    const videoSection = document.querySelector('.for-video');
    if (videoSection) videoSection.style.display = 'none';
    
    const titles = document.querySelectorAll('.section-title');
    titles.forEach(title => {
        // Don't hide the cart page title
        if (!title.closest('#cart-page')) {
            title.style.display = 'none';
        }
    });
    
    const categoriesSection = document.querySelector('.categories-section');
    if (categoriesSection) categoriesSection.style.display = 'none';
}

function goBackToProducts() {
    // Hide cart page too
    document.getElementById('cart-page').style.display = 'none';
        
    const detailsContainer = document.getElementById('product-details');
    const productsContainer = document.getElementById('products-container');

    productsContainer.style.display = 'flex';
    detailsContainer.style.display = 'none';

    showHomeSections();
};

function showHomeSections() {
    // Show video section
    const videoSection = document.querySelector('.for-video');
    if (videoSection) videoSection.style.display = 'block';
    
    // Show titles (except cart page titles)
    const titles = document.querySelectorAll('.section-title');
    titles.forEach(title => {
        if (!title.closest('#cart-page')) {
            title.style.display = 'flex';
        }
    });
    
    // Show categories section
    const categoriesSection = document.querySelector('.categories-section');
    if (categoriesSection) categoriesSection.style.display = 'block';
}