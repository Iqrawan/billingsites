// Menu Data
// Menu Data
const menuItems = [
    { id: 1, name: "Premium Small Pizza", category: "pizza", price: 600, desc: "Double Cheese Calzone, Mughlai delight.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
    { id: 2, name: "Premium Medium Pizza", category: "pizza", price: 1150, desc: "Double Cheese Calzone, Mughlai delight.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
    { id: 3, name: "Premium Large Pizza", category: "pizza", price: 1550, desc: "Double Cheese Calzone, Mughlai delight.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },

    // Regular Pizza Variations (8 flavors x 4 sizes)
    ...[
        "Chicken BBQ Ranch", "Garden Special", "Fajita Chicken",
        "Creamy Tikka", "Malai Pizza", "Extremely Hot & Spicy",
        "Peri Peri Blaze Pizza", "Alfredo Pizza"
    ].flatMap((flavor, fIdx) => [
        { id: 200 + fIdx * 4, name: `${flavor} (S)`, category: "pizza", subcategory: "regular-pizza", flavor, size: "Small", price: 500, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
        { id: 201 + fIdx * 4, name: `${flavor} (M)`, category: "pizza", subcategory: "regular-pizza", flavor, size: "Medium", price: 1000, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
        { id: 202 + fIdx * 4, name: `${flavor} (L)`, category: "pizza", subcategory: "regular-pizza", flavor, size: "Large", price: 1400, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
        { id: 203 + fIdx * 4, name: `${flavor} (J)`, category: "pizza", subcategory: "regular-pizza", flavor, size: "Jumbo", price: 1850, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" }
    ]),

    // Premium Pizza Variations (13 flavors x 4 sizes)
    ...[
        "Double Cheese Calzone", "Creamy Calzone", "Chocolate Calzone",
        "Gola Kebab Pizza", "Chicken Achari Pizza", "Mughlai",
        "Creamy Cheese", "Kebab Toppings Pizza", "Arabic Ranch",
        "Tandoori Butter Chicken", "Royal Crown Crust",
        "Chicken Pepperoni", "Beef Pepperoni"
    ].flatMap((flavor, fIdx) => [
        { id: 300 + fIdx * 4, name: `${flavor} (S)`, category: "pizza", subcategory: "premium-pizza", flavor, size: "Small", price: 600, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
        { id: 301 + fIdx * 4, name: `${flavor} (M)`, category: "pizza", subcategory: "premium-pizza", flavor, size: "Medium", price: 1150, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
        { id: 302 + fIdx * 4, name: `${flavor} (L)`, category: "pizza", subcategory: "premium-pizza", flavor, size: "Large", price: 1550, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
        { id: 303 + fIdx * 4, name: `${flavor} (J)`, category: "pizza", subcategory: "premium-pizza", flavor, size: "Jumbo", price: 2150, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" }
    ]),

    // Pizza Combos
    { id: 400, name: "Double Flavor Large", category: "pizza", subcategory: "combo", price: 1550, desc: "1 Regular + 1 Premium", image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400" },
    { id: 401, name: "Double Flavor Jumbo", category: "pizza", subcategory: "combo", price: 2000, desc: "1 Regular + 1 Premium", image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400" },
    { id: 402, name: "Four Flavor Jumbo", category: "pizza", subcategory: "combo", price: 2200, desc: "2 Regular + 2 Premium", image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400" },

    // Burger - Signature
    { id: 10, name: "Crumbs 'n' Crisp Burger", category: "burger", subcategory: "signature", price: 380, desc: "Our classic crispy chicken", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 11, name: "Crumbs 'n' Crisp Cheesy / Xtreme", category: "burger", subcategory: "signature", price: 480, desc: "Extra cheese and xtreme flavor.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 12, name: "Taste 'n' Health Special / Mega", category: "burger", subcategory: "signature", price: 600, desc: "Our signature healthy mega burger.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 13, name: "Adventure of Cheese Lava", category: "burger", subcategory: "signature", price: 600, desc: "Overflowing with cheese lava.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 14, name: "Fighter Burger", category: "burger", subcategory: "signature", price: 660, desc: "The ultimate hunger fighter.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 15, name: "Commando Burger", category: "burger", subcategory: "signature", price: 750, desc: "Elite burger for elite appetites.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 16, name: "Student Burger", category: "burger", subcategory: "signature", price: 250, desc: "Pocket friendly and delicious.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 17, name: "Meal Add-on (Fries + Drink)", category: "burger", subcategory: "signature", price: 160, desc: "Complete your meal.", image: "https://images.unsplash.com/photo-1573016652100-4729fd7b5f30?w=400" },

    // Burger - Beef
    { id: 20, name: "Gen-Z Burger", category: "burger", subcategory: "beef", price: 550, desc: "Beefy goodness", badge: "BEEF LOVERS", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400" },
    { id: 21, name: "Chipotle Dose", category: "burger", subcategory: "beef", price: 550, desc: "Chipotle kick", badge: "BEEF LOVERS", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400" },
    { id: 22, name: "Aggressive Meat", category: "burger", subcategory: "beef", price: 800, desc: "Double the meat", badge: "BEEF LOVERS", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400" },
    { id: 23, name: "Yum Pum", category: "burger", subcategory: "beef", price: 800, desc: "Flavor explosion", badge: "BEEF LOVERS", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400" },
    { id: 24, name: "Beef 'n' Turkey Forest", category: "burger", subcategory: "beef", price: 660, desc: "Unique beef and turkey combo", badge: "BEEF LOVERS", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400" },
    { id: 25, name: "Burger Meal Add-on", category: "burger", subcategory: "beef", price: 160, desc: "Fries & 345ml Drink", image: "https://images.unsplash.com/photo-1573016652100-4729fd7b5f30?w=400" },

    // Turkish Pide
    { id: 50, name: "Chicken Tikka Pide", category: "pide", price: 650, desc: "Traditional Turkish style", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
    { id: 51, name: "Chicken Malai Boti Pide", category: "pide", price: 750, desc: "Creamy malai boti", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
    { id: 52, name: "Beef Seekh Kabab Pide", category: "pide", price: 850, desc: "Traditional seekh kabab", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },

    // Fried Chicken
    { id: 60, name: "Fried Chicken (1 pc)", category: "fried-chicken", price: 250, desc: "Crispy & Juicy", image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400" },
    { id: 61, name: "Fried Chicken (2 pcs)", category: "fried-chicken", price: 480, desc: "Crispy & Juicy", image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400" },
    { id: 62, name: "Fried Chicken (5 pcs)", category: "fried-chicken", price: 1150, desc: "Crispy & Juicy", image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400" },
    { id: 63, name: "Hot Wings (10 pcs)", category: "fried-chicken", price: 600, desc: "Spicy Hot Wings", image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400" },

    // Baked Items
    { id: 70, name: "Dajaj Almashawwi (Half)", category: "baked", price: 1200, desc: "Freshly Baked Half Chicken", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400" },
    { id: 71, name: "Dajaj Almashawwi (Full)", category: "baked", price: 2200, desc: "Freshly Baked Full Chicken", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400" },
    { id: 72, name: "Baked Wings", category: "baked", price: 600, desc: "Oven Baked Wings", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400" },

    // Fries & Sandwiches
    { id: 80, name: "Regular Fries", category: "fries-sandwiches", subcategory: "fries", price: 200, desc: "Classic salted fries", image: "https://images.unsplash.com/photo-1518013031184-41d4b6700bd9?w=400" },
    { id: 81, name: "Large Fries", category: "fries-sandwiches", subcategory: "fries", price: 250, desc: "Classic salted fries", image: "https://images.unsplash.com/photo-1518013031184-41d4b6700bd9?w=400" },
    { id: 82, name: "Loaded Fries 🔥", category: "fries-sandwiches", subcategory: "fries", price: 500, desc: "Topped with cheese and chicken", isHot: true, image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=400" },
    { id: 83, name: "Mayo Fries", category: "fries-sandwiches", subcategory: "fries", price: 300, desc: "Fries with garlic mayo", image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400" },
    { id: 84, name: "Caprese Sandwich", category: "fries-sandwiches", subcategory: "sandwiches", price: 500, desc: "Served with Fries", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400" },
    { id: 85, name: "Baguette Sandwich", category: "fries-sandwiches", subcategory: "sandwiches", price: 500, desc: "Served with Fries", image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400" },

    // Extra Dips
    { id: 90, name: "Garlic Mayo Dip", category: "dips", price: 60, desc: "Creamy garlic mayo", image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400" },
    { id: 91, name: "Nacho Cheesy Dip", category: "dips", price: 80, desc: "Rich cheesy sauce", image: "https://images.unsplash.com/photo-1608475249441-2da475586f77?w=400" },
    { id: 92, name: "Special Dip", category: "dips", price: 60, desc: "Peri Peri / BBQ / Tandoori", image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400" },
    { id: 93, name: "Honey Mustard Dip", category: "dips", price: 80, desc: "Sweet and tangy", image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400" },

    // Shawarma & Rolls
    { id: 100, name: "Chicken Shawarma", category: "shawarma-rolls", subcategory: "shawarma", price: 250, desc: "Authentic taste", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400" },
    { id: 101, name: "Chicken Cheese Shawarma", category: "shawarma-rolls", subcategory: "shawarma", price: 320, desc: "Loaded with cheese", image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=400" },
    { id: 102, name: "Chicken Mayo Roll", category: "shawarma-rolls", subcategory: "rolls", price: 300, desc: "Creamy mayo roll", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400" },
    { id: 103, name: "Zinger Roll", category: "shawarma-rolls", subcategory: "rolls", price: 350, desc: "Crispy zinger roll", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400" },

    // Wraps
    { id: 110, name: "Tortilla Wrap", category: "wraps", price: 450, desc: "Loaded with chicken & sauces", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400" },
    { id: 111, name: "Zinger Wrap", category: "wraps", price: 450, desc: "Crispy zinger wrap", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400" },
    { id: 112, name: "Grilled Wrap", category: "wraps", price: 450, desc: "Healthier grilled option", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400" },

    // Deals
    {
        id: 501, name: "Regular Deal 01", category: "deals", price: 749,
        itemsIncluded: ["1 Crumbs 'n' Crisp Burger", "1 Piece Fried Chicken", "1 Fries + 1 Cold Drink (345ml)"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 502, name: "Regular Deal 02", category: "deals", price: 1299,
        itemsIncluded: ["2 Crumbs 'n' Crisp Burger", "1 Small Pizza", "2 Cold Drink (345ml)"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 503, name: "Regular Deal 03", category: "deals", price: 1399,
        itemsIncluded: ["1 Taste 'n' Health Special Burger", "1 Crumbs 'n' Crisp Mega Burger", "1 Regular Fries + 2 Cold Drink (345ml)"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 504, name: "Regular Deal 04", category: "deals", price: 2799,
        itemsIncluded: ["4 Pcs Fried Chicken", "4 Crumbs 'n' Crisp Burger", "1 Large Fries + 1 Cold Drink (1 Litre)"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 505, name: "Regular Deal 05", category: "deals", tagline: "Applicable Flavors Only",
        itemsIncluded: ["2 Small Pizza", "2 Cold Drink (345ml)"], price: 1099,
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },

    // Family Deals
    {
        id: 601, name: "Family Deal 01", category: "deals", subcategory: "family-deal", price: 1600,
        itemsIncluded: ["1 Medium Pizza", "1 Crumbs 'n' Crisp Burger", "2 Pcs Fried Chicken", "1 Litre Cold Drink"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 602, name: "Family Deal 02", category: "deals", subcategory: "family-deal", price: 2100,
        itemsIncluded: ["1 Large Pizza", "2 Crumbs 'n' Crisp Burger", "1 Regular Fries", "1 Litre Cold Drink"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 603, name: "Family Deal 03", category: "deals", subcategory: "family-deal", price: 2500,
        itemsIncluded: ["1 Jumbo Pizza", "2 Crumbs 'n' Crisp Burger", "1 Large Fries", "1.5 Litre Cold Drink"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 604, name: "Family Deal 04", category: "deals", subcategory: "family-deal", price: 3600,
        itemsIncluded: ["2 Large Pizza", "2 Crumbs 'n' Crisp Burger", "1 Large Fries", "1.5 Litre Cold Drink"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },

    // Featured Deal
    {
        id: 700, name: "Jumbo Family Deal", category: "deals", subcategory: "featured-deal", price: 3499,
        tagline: "Made for moments with family",
        itemsIncluded: [
            { icon: "🍕", text: "1 Jumbo Pizza (Regular Flavors)" },
            { icon: "🍔", text: "4 Crumbs & Crisp Burgers" },
            { icon: "🍟", text: "1 Larger Fries" },
            { icon: "🥤", text: "1.5L Cold Drink" }
        ],
        notice: "Your order will be served in 30-40 minutes!",
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },

    // Special Deals
    {
        id: 801, name: "Special Deal 01", category: "deals", subcategory: "special-deal", price: 1099,
        itemsIncluded: ["1 Medium Pizza", "1 Small Pizza", "2 Cold Drinks (345ml)"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 802, name: "Special Deal 02", category: "deals", subcategory: "special-deal", price: 1499,
        itemsIncluded: ["1 Large Pizza", "1 Small Pizza", "2 Cold Drinks (345ml)"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 803, name: "Special Deal 03", category: "deals", subcategory: "special-deal", price: 1799,
        itemsIncluded: ["1 Jumbo Pizza", "1 Small Pizza", "1 Litre Cold Drink"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 804, name: "Special Deal 04", category: "deals", subcategory: "special-deal", price: 1450,
        itemsIncluded: ["1 Large Pizza", "2 Pcs Fried Chicken", "1 Litre Cold Drink"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 805, name: "Special Deal 05", category: "deals", subcategory: "special-deal", price: 1480,
        itemsIncluded: ["1 Medium Pizza", "2 Crumbs 'n' Crisp Burger", "1 Litre Cold Drink"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },

    // Shaheen Deals
    {
        id: 901, name: "Shaheen Deal 01", category: "deals", subcategory: "shaheen-deal", price: 1680,
        itemsIncluded: ["1 Fighter Burger", "1 Commando Burger", "1 Fries", "2 Cold Drinks"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 902, name: "Shaheen Deal 02", category: "deals", subcategory: "shaheen-deal", price: 1420,
        itemsIncluded: ["1 Commando Burger", "1 Chick 'N' Chips", "1 Fries", "2 Cold Drinks"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 903, name: "Shaheen Deal 03", category: "deals", subcategory: "shaheen-deal", price: 1700,
        itemsIncluded: ["1 Aggressive Meat Burger", "1 Gen Z Burger", "1 Fries", "2 Cold Drinks"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    },
    {
        id: 904, name: "Shaheen Deal 04", category: "deals", subcategory: "shaheen-deal", price: 600,
        itemsIncluded: ["1 Chick 'N' Chips", "1 Mayo Dip", "1 Cold Drink"],
        image: "https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=400"
    }
];



// App State
let cart = [];
let orders = JSON.parse(localStorage.getItem('tnh_orders')) || [];
let activeTab = 'customer'; // Changed from 'menu' to 'customer'

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const categoryFilters = document.getElementById('category-filters');
const billItemsList = document.getElementById('bill-items');
const billTotalElement = document.getElementById('bill-total');
const navCustomer = document.getElementById('nav-customer');
const navAdmin = document.getElementById('nav-admin');
const tabs = document.querySelectorAll('.tab-content, [id$="-tab"]'); // Capture both types

// Initialization
// Initialization
function init() {
    renderFilters();
    renderMenu('all');
    renderCounterItems();
    updateCartUI();
    setupEventListeners();
}

// Render Category Filters
function renderFilters() {
    const categories = [
        { id: 'all', name: 'All' },
        { id: 'pizza', name: 'Pizza' },
        { id: 'burger', name: 'Burgers' },
        { id: 'pide', name: 'Turkish Pide' },
        { id: 'fried-chicken', name: 'Fried Chicken' },
        { id: 'baked', name: 'Baked Items' },
        { id: 'shawarma-rolls', name: 'Shawarma & Rolls' },
        { id: 'wraps', name: 'Wraps' },
        { id: 'fries-sandwiches', name: 'Fries & SandW' },
        { id: 'dips', name: 'Dips' },
        { id: 'deals', name: 'Deals' },
        { id: 'sides', name: 'Sides' }
    ];

    categoryFilters.innerHTML = categories.map(cat => `
        <button class="filter-btn px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all ${cat.id === 'all' ? 'bg-red-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" 
                data-category="${cat.id}">
            ${cat.name}
        </button>
    `).join('');

    // Re-attach filter listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('bg-red-600', 'text-white', 'shadow-md');
                b.classList.add('bg-white', 'text-slate-600', 'hover:bg-slate-100', 'border', 'border-slate-200');
            });
            btn.classList.remove('bg-white', 'text-slate-600', 'hover:bg-slate-100', 'border', 'border-slate-200');
            btn.classList.add('bg-red-600', 'text-white', 'shadow-md');
            renderMenu(btn.dataset.category);
        });
    });
}

// Render Menu
function renderMenu(category) {
    if (!menuContainer) return;
    menuContainer.innerHTML = '';

    if (category === 'all') {
        renderCategories();
        return;
    }

    // Filter items based on category or subcategory
    let filteredItems;
    if (category === 'shawarma') {
        filteredItems = menuItems.filter(i => i.category === 'shawarma-rolls' && i.subcategory === 'shawarma');
    } else if (category === 'rolls') {
        filteredItems = menuItems.filter(i => i.category === 'shawarma-rolls' && i.subcategory === 'rolls');
    } else if (category === 'fries') {
        filteredItems = menuItems.filter(i => i.category === 'fries-sandwiches' && i.subcategory === 'fries');
    } else {
        filteredItems = menuItems.filter(i => i.category === category);
    }

    // Add "Back to Categories" button
    const backBtnContainer = document.createElement('div');
    backBtnContainer.className = 'flex justify-start mb-8';
    backBtnContainer.innerHTML = `
        <button onclick="renderMenu('all')" class="bg-slate-900 text-white px-6 py-2 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-red-600 transition-all flex items-center shadow-lg">
            <i class="fas fa-arrow-left mr-2"></i> Back to Categories
        </button>
    `;
    menuContainer.appendChild(backBtnContainer);

    if (category === 'deals') {
        renderDeals();
        return;
    }

    renderGrid(filteredItems);
}

function renderCategories() {
    const categories = [
        { id: 'pizza', name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600' },
        { id: 'burger', name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
        { id: 'shawarma', name: 'SHAWARMA', image: 'https://images.unsplash.com/photo-1662116765994-1736caec6919?w=600' },
        { id: 'rolls', name: 'Rolls', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600' },
        { id: 'fries', name: 'Fries', image: 'https://images.unsplash.com/photo-1518013031184-41d4b6700bd9?w=600' },
        { id: 'fried-chicken', name: 'Fried Chicken', image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600' },
        { id: 'baked', name: 'Baked Items', image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600' },
        { id: 'deals', name: 'Deals', image: 'https://images.unsplash.com/photo-1613769049987-b31b641f25b1?w=600' }
    ];

    const categoryGrid = document.createElement('div');
    categoryGrid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-4';

    categories.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'relative h-64 rounded-3xl overflow-hidden cursor-pointer group shadow-xl transition-all hover:scale-[1.03] hover:shadow-2xl active:scale-95';
        card.onclick = () => renderMenu(cat.id);
        card.innerHTML = `
            <img src="${cat.image}" alt="${cat.name}" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-8">
                <div class="w-full">
                    <span class="block text-red-500 font-black text-[10px] uppercase tracking-widest mb-1 opacity-0 group-hover:opacity-100 transition-opacity">Explore Menu</span>
                    <h3 class="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">${cat.name}</h3>
                </div>
            </div>
            <div class="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full w-12 h-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <i class="fas fa-chevron-right text-white"></i>
            </div>
        `;
        categoryGrid.appendChild(card);
    });

    menuContainer.appendChild(categoryGrid);
}


function renderGrid(items, container = menuContainer) {
    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12';

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-3xl shadow-sm overflow-hidden border border-slate-100 transition-all hover:shadow-xl group h-full flex flex-col';
        card.innerHTML = `
            <div class="h-48 bg-slate-200 relative overflow-hidden">
                <img src="${item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'}" alt="${item.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                ${item.badge ? `<span class="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">${item.badge}</span>` : ''}
            </div>
            <div class="p-5 flex-grow flex flex-col justify-between">
                <div>
                    <h4 class="text-lg font-black text-slate-800 leading-tight mb-1 uppercase">${item.name}</h4>
                    <p class="text-xs text-slate-500 font-medium mb-4 line-clamp-2">${item.desc || (item.itemsIncluded ? item.itemsIncluded.join(', ') : '')}</p>
                </div>
                <div class="flex justify-between items-center mt-auto">
                    <span class="text-xl font-black text-red-600 italic">Rs. ${item.price}</span>
                    <button class="bg-slate-900 text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
    container.appendChild(grid);
}

function renderGroupedCategory(category) {
    const container = document.createElement('div');
    container.className = 'menu-groups-container';

    const groupedCategories = ['pizza', 'burger', 'pide', 'fried-chicken', 'baked', 'fries-sandwiches', 'dips', 'shawarma-rolls', 'wraps'];
    if (!groupedCategories.includes(category)) return;

    let html = '';

    if (category === 'pizza') {
        const premiumPizzas = menuItems.filter(i => i.category === 'pizza' && !i.subcategory);
        if (premiumPizzas.length > 0) {
            html += renderGroupCard('Specialty Pizza', 'signature', [{ items: premiumPizzas }]);
        }
        html += renderPizzaTable();
        html += renderPremiumPizzaTable();
    } else if (category === 'burger') {
        html += renderGroupCard('Signature Burgers', 'signature', [{ items: menuItems.filter(i => i.subcategory === 'signature' && i.id !== 17) }], 17);
        html += renderGroupCard('Beef Burgers', 'beef', [{ items: menuItems.filter(i => i.subcategory === 'beef' && i.id !== 25) }], 25, 'BEEF LOVERS');
    } else if (category === 'pide') {
        html += renderGroupCard('Turkish Pide', 'pide', [{ items: menuItems.filter(i => i.category === 'pide') }]);
    } else if (category === 'fried-chicken') {
        html += renderGroupCard('Fried Chicken', 'fried-chicken', [{ items: menuItems.filter(i => i.category === 'fried-chicken') }]);
    } else if (category === 'baked') {
        html += renderGroupCard('Baked Items', 'baked', [{ items: menuItems.filter(i => i.category === 'baked') }], null, null, 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400');
    } else if (category === 'fries-sandwiches') {
        html += renderGroupCard('Fries & Sandwiches', 'yellow', [
            { title: 'FRIES', items: menuItems.filter(i => i.subcategory === 'fries') },
            { title: 'SANDWICHES (Served with Fries)', items: menuItems.filter(i => i.subcategory === 'sandwiches'), itemClass: 'card-btn-item' }
        ]);
    } else if (category === 'dips') {
        html += renderGroupCard('Extra Dips', 'green', [{ items: menuItems.filter(i => i.category === 'dips'), itemClass: 'link-btn-item' }], null, null, null, '"Malir\'s favorite pizza destination for a reason!"');
    } else if (category === 'shawarma-rolls') {
        html += renderGroupCard('Shawarma & Rolls', 'red', [{ items: menuItems.filter(i => i.category === 'shawarma-rolls') }]);
    } else if (category === 'wraps') {
        html += renderGroupCard('Wraps', 'blue', [{ items: menuItems.filter(i => i.category === 'wraps') }], null, null, null, null, 'Saare wraps taaza aur healthy ingredients se taiyar kiye jate hain.');
    }

    container.innerHTML = html;
    menuContainer.appendChild(container);
}

function renderPizzaTable() {
    const flavors = [
        "Chicken BBQ Ranch", "Garden Special", "Fajita Chicken",
        "Creamy Tikka", "Malai Pizza", "Extremely Hot & Spicy",
        "Peri Peri Blaze Pizza", "Alfredo Pizza"
    ];

    let tableRows = flavors.map(flavor => {
        const variations = menuItems.filter(i => i.flavor === flavor);
        return `
            <tr class="pizza-row">
                <td class="flavor-name">${flavor}</td>
                <td class="price-cell"><button onclick="addToCart(${variations.find(v => v.size === 'Small')?.id})" class="add-pizza-btn">Add</button></td>
                <td class="price-cell"><button onclick="addToCart(${variations.find(v => v.size === 'Medium')?.id})" class="add-pizza-btn">Add</button></td>
                <td class="price-cell"><button onclick="addToCart(${variations.find(v => v.size === 'Large')?.id})" class="add-pizza-btn">Add</button></td>
                <td class="price-cell"><button onclick="addToCart(${variations.find(v => v.size === 'Jumbo')?.id})" class="add-pizza-btn">Add</button></td>
            </tr>
        `;
    }).join('');

    return `
        <div class="pizza-table-card">
            <div class="pizza-header">
                <div class="pizza-title-group">
                    <h3 class="group-title">Regular Pizza</h3>
                    <span class="badge popularity-badge pulse">MOST POPULAR</span>
                </div>
            </div>

            <div class="table-responsive">
                <table class="pizza-table">
                    <thead>
                        <tr>
                            <th>Flavor</th>
                            <th>Small (500)</th>
                            <th>Medium (1000)</th>
                            <th>Large (1400)</th>
                            <th>Jumbo (1850)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRows}
                    </tbody>
                </table>
            </div>
            <p class="table-footer-quote">"Malir's favorite pizza destination for a reason!"</p>
        </div>
    `;
}

function renderPremiumPizzaTable() {
    const flavors = [
        "Double Cheese Calzone", "Creamy Calzone", "Chocolate Calzone",
        "Gola Kebab Pizza", "Chicken Achari Pizza", "Mughlai",
        "Creamy Cheese", "Kebab Toppings Pizza", "Arabic Ranch",
        "Tandoori Butter Chicken", "Royal Crown Crust",
        "Chicken Pepperoni", "Beef Pepperoni"
    ];

    let tableRows = flavors.map(flavor => {
        const variations = menuItems.filter(i => i.flavor === flavor && i.subcategory === 'premium-pizza');
        return `
            <tr class="pizza-row premium">
                <td class="flavor-name">${flavor}</td>
                <td class="price-cell"><button onclick="addToCart(${variations.find(v => v.size === 'Small')?.id})" class="add-pizza-btn premium">Add</button></td>
                <td class="price-cell"><button onclick="addToCart(${variations.find(v => v.size === 'Medium')?.id})" class="add-pizza-btn premium">Add</button></td>
                <td class="price-cell"><button onclick="addToCart(${variations.find(v => v.size === 'Large')?.id})" class="add-pizza-btn premium">Add</button></td>
                <td class="price-cell"><button onclick="addToCart(${variations.find(v => v.size === 'Jumbo')?.id})" class="add-pizza-btn premium">Add</button></td>
            </tr>
        `;
    }).join('');

    const combos = menuItems.filter(i => i.subcategory === 'combo');
    const comboHtml = combos.map(combo => `
        <div class="combo-box ${combo.id === 401 ? 'featured' : ''}">
            <p class="combo-type">${combo.name}</p>
            <p class="combo-price">Rs. ${combo.price}</p>
            <p class="combo-desc">${combo.desc}</p>
            <button class="combo-add-btn" onclick="addToCart(${combo.id})">Add Combo</button>
        </div>
    `).join('');

    return `
        <div class="pizza-table-card premium-table-card">
            <div class="pizza-header">
                <div class="pizza-title-group">
                    <div>
                        <h3 class="group-title">Premium Pizza</h3>
                        <p class="premium-tagline">THE ULTIMATE TASTE EXPERIENCE</p>
                    </div>
                </div>
                <img src="https://img.icons8.com/color/48/pizza.png" class="pizza-icon" alt="pizza icon">
            </div>

            <div class="table-responsive">
                <table class="pizza-table premium-table">
                    <thead>
                        <tr>
                            <th>Premium Flavors</th>
                            <th>Small (600)</th>
                            <th>Medium (1150)</th>
                            <th>Large (1550)</th>
                            <th>Jumbo (2150)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRows}
                    </tbody>
                </table>
            </div>

            <div class="combo-section">
                ${comboHtml}
            </div>
        </div>
    `;
}


function renderDeals() {
    const deals = menuItems.filter(i => i.category === 'deals');
    const regularDeals = deals.filter(i => i.name.startsWith('Regular Deal'));
    const familyDeals = deals.filter(i => i.subcategory === 'family-deal' || i.name.startsWith('Family Deal'));
    const specialDeals = deals.filter(i => i.subcategory === 'special-deal' || i.name.startsWith('Special Deal'));
    const shaheenDeals = deals.filter(i => i.subcategory === 'shaheen-deal' || i.name.startsWith('Shaheen Deal'));

    let html = `
        <div class="deals-section px-4">
             <div class="bg-red-600 p-4 mb-12 shadow-md">
                <h2 class="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter text-center underline underline-offset-8">Exclusive Deals</h2>
            </div>

            <!-- Regular Deals -->
            <div class="mb-12">
                <h3 class="text-xl md:text-2xl font-black text-white bg-red-600 p-2 mb-6 uppercase italic inline-block pr-12 rounded-r-full shadow-md">01 Regular Deals</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${regularDeals.map((deal, idx) => `
                        <div class="bg-white p-5 rounded-xl shadow-sm border-l-8 border-red-600 transition-all hover:scale-[1.02] flex flex-col justify-between h-full">
                            <div>
                                <div class="flex justify-between items-start mb-2">
                                    <h4 class="font-black text-red-600 uppercase text-xs">DEAL 0${idx + 1}</h4>
                                    <span class="font-black text-slate-900 italic text-xl leading-none">Rs. ${deal.price}</span>
                                </div>
                                <p class="text-[10px] text-slate-500 mb-4 italic font-bold leading-tight">${deal.itemsIncluded.join(', ')}</p>
                            </div>
                            <button class="w-full bg-red-600 text-white py-2 rounded-lg font-black uppercase text-xs tracking-widest hover:bg-slate-900 shadow-md transition-colors" onclick="addToCart(${deal.id})">Add to Order</button>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Family Deals -->
            <div class="mb-12">
                <h3 class="text-xl md:text-2xl font-black text-white bg-red-800 p-2 mb-6 uppercase italic inline-block pr-12 rounded-r-full shadow-md">02 Family Deals</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${familyDeals.map((deal, idx) => `
                        <div class="bg-white p-5 rounded-xl shadow-sm border-l-8 border-red-800 transition-all hover:scale-[1.02] flex flex-col justify-between h-full">
                            <div>
                                <div class="flex justify-between items-start mb-2">
                                    <h4 class="font-black text-red-800 uppercase text-xs">FAMILY DEAL 0${idx + 1}</h4>
                                    <span class="font-black text-slate-900 italic text-xl leading-none">Rs. ${deal.price}</span>
                                </div>
                                <p class="text-[10px] text-slate-500 mb-4 italic font-bold leading-tight">${deal.itemsIncluded.join(', ')}</p>
                            </div>
                            <button class="w-full bg-red-800 text-white py-2 rounded-lg font-black uppercase text-xs tracking-widest hover:bg-slate-900 shadow-md transition-colors" onclick="addToCart(${deal.id})">Add to Order</button>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Special Deals -->
            <div class="mb-12">
                <h3 class="text-xl md:text-2xl font-black text-white bg-orange-600 p-2 mb-6 uppercase italic inline-block pr-12 rounded-r-full shadow-md">03 Special Deals</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${specialDeals.map((deal, idx) => `
                        <div class="bg-white p-5 rounded-xl shadow-sm border-l-8 border-orange-600 transition-all hover:scale-[1.02] flex flex-col justify-between h-full">
                            <div>
                                <div class="flex justify-between items-start mb-2">
                                    <h4 class="font-black text-orange-600 uppercase text-xs">SPECIAL DEAL 0${idx + 1}</h4>
                                    <span class="font-black text-slate-900 italic text-xl leading-none">Rs. ${deal.price}</span>
                                </div>
                                <p class="text-[10px] text-slate-500 mb-4 italic font-bold leading-tight">${deal.itemsIncluded.join(', ')}</p>
                            </div>
                            <button class="w-full bg-orange-600 text-white py-2 rounded-lg font-black uppercase text-xs tracking-widest hover:bg-slate-900 shadow-md transition-colors" onclick="addToCart(${deal.id})">Add to Order</button>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Shaheen Deals -->
            <div class="mb-12">
                <h3 class="text-xl md:text-2xl font-black text-white bg-green-600 p-2 mb-6 uppercase italic inline-block pr-12 rounded-r-full shadow-md">Shaheen Deals</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    ${shaheenDeals.map((deal, idx) => `
                        <div class="bg-white p-4 rounded-xl shadow-sm border-l-8 border-green-500 transition-all hover:scale-[1.02] flex flex-col justify-between h-full">
                            <div>
                                <h4 class="font-black text-red-600 uppercase text-xs mb-1">SHAHEEN DEAL 0${idx + 1}</h4>
                                <p class="text-[10px] text-slate-500 mb-3 italic font-bold leading-tight line-clamp-2">${deal.itemsIncluded.join(', ')}</p>
                                <p class="font-black text-slate-900 text-2xl italic mb-3">Rs. ${deal.price}</p>
                            </div>
                            <button class="w-full bg-green-600 text-white py-1.5 rounded-lg font-black uppercase text-xs tracking-tighter hover:bg-slate-900 shadow-sm transition-colors" onclick="addToCart(${deal.id})">Add to Bill</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;

    menuContainer.innerHTML = html;
}

function renderGroupCard(title, type, sections, mealAddonId, badgeText, imageUrl, footerQuote, footerNotice) {
    const isBeef = type === 'beef';
    const isBaked = type === 'baked';
    const mealAddon = mealAddonId ? menuItems.find(i => i.id === mealAddonId) : null;

    let borderClass = 'border-red-600';
    let headerBg = 'bg-red-600';
    if (isBeef) { borderClass = 'border-slate-800'; headerBg = 'bg-slate-800'; }
    if (isBaked) { borderClass = 'border-orange-500'; headerBg = 'bg-orange-600'; }

    let sectionsHtml = sections.map(section => {
        let itemsHtml = section.items.map(item => `
            <div class="group-item flex justify-between items-center py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-1 rounded">
                <div class="item-info">
                    <span class="font-black text-slate-800 text-xs uppercase leading-tight">${item.name}</span>
                    <span class="text-[9px] text-slate-400 font-bold uppercase tracking-widest">${item.desc || ''}</span>
                </div>
                <button class="bg-slate-50 text-slate-900 border border-slate-200 px-3 py-1 rounded-lg font-black text-[10px] hover:bg-red-600 hover:text-white transition-all min-w-[80px]" onclick="addToCart(${item.id})">
                    Rs. ${item.price}
                </button>
            </div>
        `).join('');

        return `
            ${section.title ? `<h5 class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 mt-4 border-b border-slate-50 pb-1">${section.title}</h5>` : ''}
            <div class="space-y-0.5">${itemsHtml}</div>
        `;
    }).join('');

    return `
        <div class="bg-white p-6 rounded-xl shadow-sm border-l-8 ${borderClass} mb-8">
            <h3 class="text-xl md:text-2xl font-black text-white ${headerBg} mb-6 uppercase italic inline-block pr-12 p-2 rounded-r-full shadow shadow-slate-100">${title}</h3>
            <div class="space-y-4">
                ${sectionsHtml}
            </div>
            ${mealAddon ? `
                <div class="mt-8 p-3 bg-red-50 rounded-xl border border-red-100 flex justify-between items-center">
                    <div>
                        <span class="block text-[9px] font-black text-red-400 uppercase tracking-widest mb-0.5">Make it a meal</span>
                        <span class="font-black text-red-900 text-xs italic">${mealAddon.name}</span>
                    </div>
                    <button class="bg-red-600 text-white px-3 py-1.5 rounded-lg font-black text-[10px] shadow-sm uppercase tracking-tighter" onclick="addToCart(${mealAddon.id})">
                        + Rs. ${mealAddon.price}
                    </button>
                </div>
            ` : ''}
        </div>
    `;
}




// Add to Cart
window.addToCart = function (itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existing = cart.find(i => i.id === itemId);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    updateCartUI();
    updateAdminUI();
}

window.clearBill = function () {
    if (cart.length === 0) return;
    if (confirm("Pura bill clear karna hai?")) {
        cart = [];
        updateCartUI();
        updateAdminUI();
    }
}

// Update Cart UI
function updateCartUI() {
    // Update List
    if (!billItemsList) return;

    if (cart.length === 0) {
        billItemsList.innerHTML = `<p class="text-slate-300 text-center py-20 italic font-bold uppercase tracking-widest text-xs">Bill is empty</p>`;
    } else {
        billItemsList.innerHTML = '';
        cart.forEach(item => {
            const el = document.createElement('div');
            el.className = 'flex items-center justify-between py-1.5 border-b border-gray-50 group relative';
            el.innerHTML = `
                <div class="flex-grow">
                    <div class="flex justify-between items-start">
                        <span class="font-bold text-slate-800 uppercase text-xs leading-none">${item.name} <span class="text-[10px] text-red-600 ml-1 font-black italic">x${item.qty}</span></span>
                        <span class="font-black text-slate-900 text-xs italic">Rs. ${item.price * item.qty}</span>
                    </div>
                    <div class="flex items-center space-x-4 mt-1 no-print opacity-0 group-hover:opacity-100 transition-opacity">
                        <button class="text-[9px] font-black text-red-500 uppercase tracking-tighter hover:underline" onclick="updateQty(${item.id}, -1)">Remove</button>
                        <button class="text-[9px] font-black text-green-500 uppercase tracking-tighter hover:underline" onclick="updateQty(${item.id}, 1)">Add More</button>
                    </div>
                </div>
            `;
            billItemsList.appendChild(el);
        });
    }

    // Update Totals
    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    if (billTotalElement) billTotalElement.innerText = `Rs. ${total}`;
}

window.updateQty = function (itemId, delta) {
    const index = cart.findIndex(i => i.id === itemId);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty === 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

// Event Listeners
function setupEventListeners() {
    // Tab Switching
    if (navCustomer) navCustomer.addEventListener('click', () => switchTab('customer'));
    if (navAdmin) navAdmin.addEventListener('click', () => switchTab('admin'));

    // Checkout
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', handleCheckout);

    const printBtn = document.getElementById('print-btn');
    if (printBtn) printBtn.addEventListener('click', printAndSaveSale);
}

function handleCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const msg = generateWhatsAppMsg(cart);

    // Save Order
    const order = {
        id: Date.now(),
        items: [...cart],
        total,
        date: new Date().toISOString(),
        payment: document.getElementById('payment-method').value,
        status: 'completed'
    };

    orders.unshift(order); // Newest first
    localStorage.setItem('tnh_orders', JSON.stringify(orders));

    window.open(`https://wa.me/923086666802?text=${encodeURIComponent(msg)}`);

    // Reset Cart
    cart = [];
    updateCartUI();
    updateAdminUI();
}

function generateWhatsAppMsg(cartData) {
    let msg = "*New Order from Taste 'N' Health*\n\n";
    cartData.forEach(item => {
        msg += `• ${item.name} x${item.qty} - Rs. ${item.price * item.qty}\n`;
    });

    const total = cartData.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const payment = document.getElementById('payment-method').value;

    msg += `\n*Total: Rs. ${total}*\n`;
    msg += `*Payment:* ${payment}\n`;
    msg += `\n_Sent via T'N'H Digital POS_`;
    return msg;
}

function switchTab(tabId) {
    activeTab = tabId;

    // Update Tabs
    document.getElementById('customer-tab').classList.toggle('hidden', tabId !== 'customer');
    document.getElementById('admin-tab').classList.toggle('hidden', tabId !== 'admin');

    // Update Nav Buttons
    if (tabId === 'customer') {
        navCustomer.classList.remove('bg-gray-900', 'text-white', 'opacity-80');
        navCustomer.classList.add('bg-white', 'text-red-600');
        navAdmin.classList.remove('bg-white', 'text-red-600');
        navAdmin.classList.add('bg-gray-900', 'text-white', 'opacity-80');
    } else {
        navAdmin.classList.remove('bg-gray-900', 'text-white', 'opacity-80');
        navAdmin.classList.add('bg-white', 'text-red-600');
        navCustomer.classList.remove('bg-white', 'text-red-600');
        navCustomer.classList.add('bg-gray-900', 'text-white', 'opacity-80');
        updateAdminUI();
    }
}

function updateAdminUI() {
    renderCounterItems();

    // Update Revenue Stats
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    document.getElementById('admin-order-count').innerText = orders.length;
    document.getElementById('admin-revenue').innerText = `Rs. ${totalRevenue}`;
}

function renderCounterItems() {
    const container = document.getElementById('counter-items-container');
    if (!container) return;

    const sections = [
        { title: "Pizzas (Regular & Premium)", categories: ['pizza'] },
        { title: "Signature Burgers", categories: ['burger'] },
        { title: "Deals (Special & Shaheen)", categories: ['deals'] },
        { title: "Chicken, Pide & Shawarma", categories: ['pide', 'fried-chicken', 'shawarma-rolls', 'wraps'] },
        { title: "Sides, Dips & Baked", categories: ['fries-sandwiches', 'dips', 'baked'] }
    ];

    container.innerHTML = sections.map(section => {
        const items = menuItems.filter(i => section.categories.includes(i.category));

        // Filter some items to keep the grid clean for buttons (mostly for pizza sizes)
        // For pizza, we only want the main size variations to be easily clickable
        let filteredItems = items;
        if (section.categories.includes('pizza')) {
            // Keep mostly Large and Medium for quick billing
            filteredItems = items.filter(i => !i.subcategory || ['Large', 'Medium'].includes(i.size) || i.subcategory === 'combo');
        }

        return `
            <div class="billing-section">
                <div class="category-header">${section.title}</div>
                <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 mt-3">
                    ${filteredItems.slice(0, 15).map(item => `
                        <button onclick="addToCart(${item.id})" class="item-btn shadow-sm">
                            <span class="line-clamp-2">${item.name}</span>
                            <span class="text-red-600 italic">Rs. ${item.price}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
}

// Daily Report Logic
window.showReport = function () {
    const today = new Date().toISOString().split('T')[0];
    const todaysOrders = orders.filter(o => o.date.startsWith(today));
    const totalRevenue = todaysOrders.reduce((sum, o) => sum + o.total, 0);

    document.getElementById('report-orders').innerText = todaysOrders.length;
    document.getElementById('report-total').innerText = `Rs. ${totalRevenue}`;
    document.getElementById('report-modal').classList.remove('hidden');
}

window.hideReport = function () {
    document.getElementById('report-modal').classList.add('hidden');
}

window.resetReport = function () {
    if (confirm("Kya aap aaj ki sales zero karna chahte hain? (Reset Day)")) {
        const today = new Date().toISOString().split('T')[0];
        orders = orders.filter(o => !o.date.startsWith(today));
        localStorage.setItem('tnh_orders', JSON.stringify(orders));
        updateAdminUI();
        hideReport();
    }
}

window.printAndSaveSale = function () {
    if (cart.length === 0) {
        alert("Pehle items select karein!");
        return;
    }

    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    // Save to history immediately
    const order = {
        id: Date.now(),
        items: [...cart],
        total,
        date: new Date().toISOString(),
        payment: 'cash', // Default for counter
        status: 'completed'
    };

    orders.unshift(order);
    localStorage.setItem('tnh_orders', JSON.stringify(orders));

    // Trigger Print
    printReceipt();

    // Reset
    cart = [];
    updateCartUI();
    updateAdminUI();
}

function printReceipt() {
    const printArea = document.getElementById('print-receipt');
    const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    let itemsHtml = '';
    cart.forEach(item => {
        itemsHtml += `
            <div style="display: flex; justify-content: space-between; border-bottom: 1px dotted #ccc; padding: 4px 0;">
                <span style="font-weight: bold;">${item.name} x${item.qty}</span>
                <span style="font-weight: 900; font-style: italic;">Rs. ${item.price * item.qty}</span>
            </div>
        `;
    });

    printArea.innerHTML = `
        <div style="width: 80mm; font-family: 'Poppins', sans-serif; padding: 20px; color: #000;">
            <div style="text-align: center; border-bottom: 2px dashed #000; padding-bottom: 10px; margin-bottom: 15px;">
                <h2 style="margin: 0; font-size: 24px; font-weight: 900; font-style: italic; letter-spacing: -1px;">TASTE 'N' HEALTH</h2>
                <p style="margin: 2px 0; font-size: 10px; font-weight: bold; text-transform: uppercase; color: #666;">Gohar Green City, Karachi</p>
                <p style="margin: 5px 0; font-size: 10px; font-weight: bold; font-family: monospace;">${new Date().toLocaleString()}</p>
            </div>
            <div style="font-size: 13px;">
                ${itemsHtml}
            </div>
            <div style="border-top: 3px solid #000; margin-top: 15px; padding-top: 8px;">
                <div style="display: flex; justify-content: space-between; items-center;">
                    <span style="font-weight: 900; font-size: 12px; letter-spacing: 1px;">TOTAL:</span>
                    <span style="font-weight: 900; font-size: 24px; font-style: italic;">Rs. ${totalAmount}</span>
                </div>
            </div>
            <div style="text-align: center; margin-top: 30px; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                * Shukriya / Thank You *
            </div>
        </div>
    `;

    window.print();
}

// Global scope initialization
window.switchTab = function (tabId) {
    activeTab = tabId;
    document.getElementById('customer-tab').classList.toggle('hidden', tabId !== 'customer');
    document.getElementById('admin-tab').classList.toggle('hidden', tabId !== 'admin');

    if (tabId === 'customer') {
        navCustomer.classList.remove('bg-gray-900', 'text-white', 'opacity-80');
        navCustomer.classList.add('bg-white', 'text-red-600');
        navAdmin.classList.remove('bg-white', 'text-red-600');
        navAdmin.classList.add('bg-gray-900', 'text-white', 'opacity-80');
    } else {
        navAdmin.classList.remove('bg-gray-900', 'text-white', 'opacity-80');
        navAdmin.classList.add('bg-white', 'text-red-600');
        navCustomer.classList.remove('bg-white', 'text-red-600');
        navCustomer.classList.add('bg-gray-900', 'text-white', 'opacity-80');
        updateAdminUI();
    }
};

init();
