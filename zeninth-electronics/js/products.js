const products = [
    {
        id: 1,
        name: "Samsung Galaxy S23 Ultra",
        price: 1199.99,
        oldPrice: 1299.99,
        category: "phones",
        image: "images/samsung-s23-ultra.jpg",
        rating: 4.8,
        reviewCount: 156,
        features: [
            "6.8" Dynamic AMOLED 2X Display",
            "200MP Main Camera",
            "5000mAh Battery",
            "12GB RAM + 1TB Storage",
            "IP68 Water & Dust Resistant"
        ],
        description: "The ultimate smartphone with professional-grade camera and powerful performance.",
        inStock: true
    },
    {
        id: 2,
        name: "Apple MacBook Pro 16" M2 Pro",
        price: 2499.99,
        category: "laptops",
        image: "images/macbook-pro-16.jpg",
        rating: 4.9,
        reviewCount: 89,
        features: [
            "16.2" Liquid Retina XDR Display",
            "M2 Pro Chip (12-core CPU, 19-core GPU)",
            "16GB Unified Memory",
            "1TB SSD Storage",
            "Up to 22 hours battery life"
        ],
        description: "Supercharged by M2 Pro, MacBook Pro takes its power and efficiency further than ever.",
        inStock: true
    },
    {
        id: 3,
        name: "Dell XPS 15",
        price: 1799.99,
        oldPrice: 1999.99,
        category: "laptops",
        image: "images/dell-xps-15.jpg",
        rating: 4.7,
        reviewCount: 124,
        features: [
            "15.6" 4K UHD+ Touch Display",
            "Intel Core i9-13900H",
            "NVIDIA RTX 4070 8GB",
            "32GB DDR5 RAM",
            "1TB NVMe SSD"
        ],
        description: "The most powerful 15-inch creative laptop with stunning 4K display.",
        inStock: true
    },
    {
        id: 4,
        name: "Sony WH-1000XM5",
        price: 399.99,
        category: "audio",
        image: "images/sony-wh1000xm5.jpg",
        rating: 4.8,
        reviewCount: 342,
        features: [
            "Industry-leading noise cancellation",
            "30-hour battery life",
            "8 microphones for crystal clear calls",
            "Lightweight & comfortable",
            "Multipoint connection"
        ],
        description: "Premium wireless noise-canceling headphones with exceptional sound quality.",
        inStock: true
    },
    {
        id: 5,
        name: "5kW Solar Power System",
        price: 4999.99,
        category: "solar",
        image: "images/5kw-solar-system.jpg",
        rating: 4.9,
        reviewCount: 56,
        features: [
            "5kW Hybrid Inverter",
            "8 x 550W Solar Panels",
            "10kWh Lithium Battery",
            "WiFi Monitoring",
            "5-Year Warranty"
        ],
        description: "Complete 5kW solar power system for home use with battery backup.",
        inStock: true
    },
    {
        id: 6,
        name: "Samsung 55" QLED 4K Smart TV",
        price: 899.99,
        oldPrice: 1099.99,
        category: "tvs",
        image: "images/samsung-qled-tv.jpg",
        rating: 4.7,
        reviewCount: 231,
        features: [
            "55" QLED 4K Resolution",
            "Quantum HDR 16X",
            "Smart TV with Tizen OS",
            "4 HDMI Ports",
            "Voice Control with Bixby"
        ],
        description: "Experience stunning picture quality with Quantum Dot technology.",
        inStock: true
    }
];

// Function to get all products
function getAllProducts() {
    return products;
}

// Function to get products by category
function getProductsByCategory(category) {
    return products.filter(product => product.category === category);
}

// Function to get a single product by ID
function getProductById(id) {
    return products.find(product => product.id === id);
}

// Function to get featured products (first 3 products as example)
function getFeaturedProducts() {
    return products.slice(0, 3);
}

export { getAllProducts, getProductsByCategory, getProductById, getFeaturedProducts };
