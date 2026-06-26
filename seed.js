const pool = require('./db');
const queries = require('./queries');

const dummyProducts = [
    {
        name: 'Quantum Wireless Headphones',
        description: 'High-fidelity noise cancelling wireless headphones with an incredible 40-hour battery life and premium build quality.',
        price: 199.99,
        image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
        stock: 50
    },
    {
        name: 'Aero Smartwatch Pro',
        description: 'Next-gen smartwatch with advanced health tracking, including ECG, blood oxygen monitor, and fitness coaching.',
        price: 249.50,
        image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
        stock: 30
    },
    {
        name: 'Mechanical Keyboard X',
        description: 'RGB mechanical keyboard with hot-swappable tactile switches for the ultimate typing and gaming experience.',
        price: 129.99,
        image_url: 'https://images.unsplash.com/photo-1595225476474-87563907a212',
        stock: 100
    },
    {
        name: 'UltraWide Curved Monitor 34"',
        description: 'Immersive 34-inch curved UltraWide monitor perfect for both high-end gaming and extreme productivity.',
        price: 499.00,
        image_url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf',
        stock: 15
    },
    {
        name: 'ErgoMaster Wireless Mouse',
        description: 'Ergonomic wireless mouse designed to reduce wrist strain, featuring ultra-low latency and customizable buttons.',
        price: 79.99,
        image_url: 'https://images.unsplash.com/photo-1527814050087-3793815479bd',
        stock: 75
    },
    {
        name: 'Podcaster Studio Microphone',
        description: 'Professional-grade condenser microphone ensuring crystal clear audio for podcasting, streaming, and recording.',
        price: 159.00,
        image_url: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc',
        stock: 40
    }
];

async function seedProducts() {
    try {
        console.log('Connected to DB. Seeding dummy products...');
        
        for (const product of dummyProducts) {
            await pool.query(queries.CREATE_PRODUCT, [
                product.name,
                product.description,
                product.price,
                product.image_url,
                product.stock
            ]);
            console.log(`Added: ${product.name}`);
        }
        
        console.log('Successfully added all dummy products!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding products:', error);
        process.exit(1);
    }
}

seedProducts();
