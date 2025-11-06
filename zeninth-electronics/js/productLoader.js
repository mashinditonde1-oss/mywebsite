// Function to format price with comma separators
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(price);
}

// Function to render star ratings
function renderRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}

// Function to create product card HTML
function createProductCard(product) {
    const oldPrice = product.oldPrice 
        ? `<span class="old-price">$${formatPrice(product.oldPrice)}</span> ` 
        : '';
        
    return `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image hover-scale">
                ${product.oldPrice ? '<span class="sale-badge">Sale</span>' : ''}
                <img src="${product.image}" alt="${product.name}" class="product-img" 
                     onerror="this.onerror=null; this.src='images/placeholder-product.jpg'">
                <div class="product-overlay">
                    <button class="quick-view" data-product-id="${product.id}">
                        <i class="fas fa-eye"></i> Quick View
                    </button>
                </div>
            </div>
            <h3>${product.name}</h3>
            <div class="price-rating">
                <span class="price">
                    ${oldPrice}
                    $${formatPrice(product.price)}
                </span>
                <div class="stars">
                    ${renderRating(product.rating)}
                    <span>(${product.reviewCount})</span>
                </div>
            </div>
            <a href="https://wa.me/263773029654?text=Hi%20Zeninth%20Electronics!%20I'm%20interested%20in%20purchasing%20the%20${encodeURIComponent(product.name)}%20%28${encodeURIComponent('$' + formatPrice(product.price))}%29.%20Please%20let%20me%20know%20if%20it's%20available%20and%20the%20delivery%20options." 
               class="btn btn-secondary btn-hover" target="_blank" rel="noopener noreferrer">
                <span>Order on WhatsApp</span>
                <i class="fab fa-whatsapp"></i>
            </a>
        </div>
    `;
}

// Function to load and display products
async function loadProducts() {
    try {
        // Load products from JSON file
        const response = await fetch('../data/products.json');
        const data = await response.json();
        const products = data.products;

        // Get the products container
        const productsContainer = document.querySelector('.products-grid');
        
        if (!productsContainer) return;

        // Clear existing content
        productsContainer.innerHTML = '';

        // Add each product to the container
        products.forEach(product => {
            productsContainer.innerHTML += createProductCard(product);
        });

        // Initialize AOS for new elements
        if (window.AOS) {
            AOS.refresh();
        }

    } catch (error) {
        console.error('Error loading products:', error);
    }
}

// Load products when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', loadProducts);

// Make the loadProducts function available globally
window.loadProducts = loadProducts;
