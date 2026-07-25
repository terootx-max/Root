// Sample Products Data
const products = [
    // Clothing
    {
        id: 1,
        name: "Silk Evening Gown",
        category: "clothing",
        price: "$2,499",
        emoji: "👗"
    },
    {
        id: 2,
        name: "Premium Cotton Shirt",
        category: "clothing",
        price: "$899",
        emoji: "👔"
    },
    {
        id: 3,
        name: "Luxury Sweater",
        category: "clothing",
        price: "$1,299",
        emoji: "🧥"
    },
    {
        id: 4,
        name: "Tailored Blazer",
        category: "clothing",
        price: "$1,799",
        emoji: "🎩"
    },
    // Accessories
    {
        id: 5,
        name: "Designer Handbag",
        category: "accessories",
        price: "$3,299",
        emoji: "👜"
    },
    {
        id: 6,
        name: "Gold Chain Necklace",
        category: "accessories",
        price: "$1,599",
        emoji: "⛓️"
    },
    {
        id: 7,
        name: "Diamond Earrings",
        category: "accessories",
        price: "$4,999",
        emoji: "💎"
    },
    {
        id: 8,
        name: "Silk Scarf",
        category: "accessories",
        price: "$599",
        emoji: "🧣"
    },
    // Footwear
    {
        id: 9,
        name: "Designer Heels",
        category: "footwear",
        price: "$1,899",
        emoji: "👠"
    },
    {
        id: 10,
        name: "Leather Boots",
        category: "footwear",
        price: "$2,199",
        emoji: "👢"
    },
    {
        id: 11,
        name: "Luxury Sneakers",
        category: "footwear",
        price: "$1,299",
        emoji: "👟"
    },
    {
        id: 12,
        name: "Formal Dress Shoes",
        category: "footwear",
        price: "$1,599",
        emoji: "🥾"
    },
    // Outerwear
    {
        id: 13,
        name: "Cashmere Coat",
        category: "outerwear",
        price: "$4,299",
        emoji: "🧥"
    },
    {
        id: 14,
        name: "Wool Jacket",
        category: "outerwear",
        price: "$2,499",
        emoji: "🧥"
    },
    {
        id: 15,
        name: "Trench Coat",
        category: "outerwear",
        price: "$3,199",
        emoji: "🧥"
    },
    {
        id: 16,
        name: "Leather Jacket",
        category: "outerwear",
        price: "$3,599",
        emoji: "🧥"
    },
    // Activewear
    {
        id: 17,
        name: "Performance Leggings",
        category: "activewear",
        price: "$299",
        emoji: "🩳"
    },
    {
        id: 18,
        name: "Yoga Top",
        category: "activewear",
        price: "$199",
        emoji: "👕"
    },
    {
        id: 19,
        name: "Running Jacket",
        category: "activewear",
        price: "$599",
        emoji: "🧥"
    },
    {
        id: 20,
        name: "Sports Bra",
        category: "activewear",
        price: "$199",
        emoji: "👕"
    },
    // Intimates
    {
        id: 21,
        name: "Luxury Lingerie Set",
        category: "intimates",
        price: "$799",
        emoji: "👗"
    },
    {
        id: 22,
        name: "Silk Camisole",
        category: "intimates",
        price: "$399",
        emoji: "👗"
    },
    {
        id: 23,
        name: "Premium Undergarments",
        category: "intimates",
        price: "$199",
        emoji: "���"
    },
    {
        id: 24,
        name: "Silk Robe",
        category: "intimates",
        price: "$599",
        emoji: "🧥"
    },
    // Swimwear
    {
        id: 25,
        name: "Designer Bikini",
        category: "swimwear",
        price: "$699",
        emoji: "🩱"
    },
    {
        id: 26,
        name: "One-Piece Swimsuit",
        category: "swimwear",
        price: "$799",
        emoji: "🩱"
    },
    {
        id: 27,
        name: "Cover-Up Dress",
        category: "swimwear",
        price: "$599",
        emoji: "👗"
    },
    {
        id: 28,
        name: "Luxury Beach Shorts",
        category: "swimwear",
        price: "$499",
        emoji: "🩳"
    }
];

// Display All Products on Load
function displayProducts(filterCategory = null) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    const filteredProducts = filterCategory
        ? products.filter(p => p.category === filterCategory)
        : products;

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">${product.price}</div>
                <button class="add-to-cart" onclick="addToCart('${product.name}', '${product.price}')">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });

    // Scroll to products section
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Show Category
function showCategory(category) {
    displayProducts(category);
}

// Add to Cart
function addToCart(productName, price) {
    alert(`✅ ${productName} (${price}) added to cart!`);
    // In a real application, this would update the cart state
}

// Initialize products on page load
window.addEventListener('load', () => {
    displayProducts();
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});