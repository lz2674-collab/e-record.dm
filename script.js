// Product Data
const products = [
    {
        id: 1,
        title: "Dark Side of the Moon",
        artist: "Pink Floyd",
        price: 89.99,
        genre: "Progressive Rock",
        year: 1973,
        rating: 5,
        description: "A masterpiece of progressive rock that explores themes of life, death, and human nature. Features iconic tracks like 'Money' and 'Time'.",
        image: "🎵",
        inStock: true,
        featured: true
    },
    {
        id: 2,
        title: "Thriller",
        artist: "Michael Jackson",
        price: 79.99,
        genre: "Pop",
        year: 1982,
        rating: 5,
        description: "The best-selling album of all time, featuring groundbreaking production and unforgettable hits like 'Billie Jean' and 'Beat It'.",
        image: "🎤",
        inStock: true,
        featured: true
    },
    {
        id: 3,
        title: "Kind of Blue",
        artist: "Miles Davis",
        price: 94.99,
        genre: "Jazz",
        year: 1959,
        rating: 5,
        description: "A landmark album in jazz history, featuring modal jazz improvisation and a stellar lineup of musicians.",
        image: "🎷",
        inStock: true,
        featured: true
    },
    {
        id: 4,
        title: "Nevermind",
        artist: "Nirvana",
        price: 84.99,
        genre: "Grunge",
        year: 1991,
        rating: 5,
        description: "The album that defined a generation, featuring the iconic 'Smells Like Teen Spirit' and other grunge classics.",
        image: "🎸",
        inStock: true,
        featured: false
    },
    {
        id: 5,
        title: "Rumours",
        artist: "Fleetwood Mac",
        price: 76.99,
        genre: "Rock",
        year: 1977,
        rating: 4,
        description: "A classic rock album filled with emotional depth and musical excellence, featuring hits like 'Go Your Own Way'.",
        image: "🎹",
        inStock: true,
        featured: false
    },
    {
        id: 6,
        title: "Abbey Road",
        artist: "The Beatles",
        price: 99.99,
        genre: "Rock",
        year: 1969,
        rating: 5,
        description: "The final album recorded by The Beatles, featuring innovative production and timeless melodies.",
        image: "🎼",
        inStock: true,
        featured: true
    },
    {
        id: 7,
        title: "OK Computer",
        artist: "Radiohead",
        price: 87.99,
        genre: "Alternative Rock",
        year: 1997,
        rating: 5,
        description: "A groundbreaking album that explores themes of technology and alienation in the modern world.",
        image: "🎧",
        inStock: true,
        featured: false
    },
    {
        id: 8,
        title: "Random Access Memories",
        artist: "Daft Punk",
        price: 92.99,
        genre: "Electronic",
        year: 2013,
        rating: 4,
        description: "A modern electronic masterpiece that blends disco, funk, and house music with contemporary production.",
        image: "🎛️",
        inStock: true,
        featured: true
    },
    {
        id: 9,
        title: "Back to Black",
        artist: "Amy Winehouse",
        price: 73.99,
        genre: "Soul",
        year: 2006,
        rating: 5,
        description: "A soulful masterpiece that showcases Amy's incredible voice and songwriting talent.",
        image: "🎤",
        inStock: true,
        featured: false
    },
    {
        id: 10,
        title: "Discovery",
        artist: "Daft Punk",
        price: 85.99,
        genre: "Electronic",
        year: 2001,
        rating: 4,
        description: "An electronic music classic featuring the iconic 'One More Time' and other dance floor hits.",
        image: "🎵",
        inStock: true,
        featured: false
    },
    {
        id: 11,
        title: "Blue",
        artist: "Joni Mitchell",
        price: 81.99,
        genre: "Folk",
        year: 1971,
        rating: 5,
        description: "A deeply personal and influential folk album that showcases Joni's exceptional songwriting and guitar work.",
        image: "🪕",
        inStock: true,
        featured: false
    },
    {
        id: 12,
        title: "To Pimp a Butterfly",
        artist: "Kendrick Lamar",
        price: 88.99,
        genre: "Hip-Hop",
        year: 2015,
        rating: 5,
        description: "A powerful and politically charged hip-hop album that addresses social issues and personal growth.",
        image: "🎤",
        inStock: true,
        featured: true
    }
];

// Cart functionality
let cart = [];
let cartCount = 0;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartCountElement = document.querySelector('.cart-count');
const modal = document.getElementById('productModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.querySelector('.close');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupEventListeners();
    updateCartDisplay();
});

// Load products to the grid
function loadProducts() {
    const featuredProducts = products.filter(product => product.featured);
    
    productsGrid.innerHTML = featuredProducts.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">
                <span class="product-emoji">${product.image}</span>
            </div>
            <div class="product-info">
                <h3>${product.title}</h3>
                <p class="product-artist">${product.artist}</p>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                </div>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Generate star rating
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<i class="fas fa-star star ${i <= rating ? 'filled' : ''}"></i>`;
    }
    return stars;
}

// Open product modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    modalContent.innerHTML = `
        <div class="modal-product">
            <div class="modal-product-image">
                <span class="product-emoji-large">${product.image}</span>
            </div>
            <div class="modal-product-info">
                <h2>${product.title}</h2>
                <p class="modal-artist">${product.artist}</p>
                <div class="modal-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-text">(${product.rating}/5)</span>
                </div>
                <div class="modal-details">
                    <p><strong>Genre:</strong> ${product.genre}</p>
                    <p><strong>Year:</strong> ${product.year}</p>
                    <p><strong>Price:</strong> <span class="modal-price">$${product.price}</span></p>
                    <p><strong>Stock:</strong> ${product.inStock ? 'In Stock' : 'Out of Stock'}</p>
                </div>
                <p class="modal-description">${product.description}</p>
                <div class="modal-actions">
                    <button class="btn-primary modal-add-cart" onclick="addToCart(${product.id}); closeProductModal();">
                        Add to Cart - $${product.price}
                    </button>
                    <button class="btn-secondary" onclick="closeProductModal()">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close product modal
function closeProductModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    cartCount++;
    updateCartDisplay();
    showNotification(`${product.title} added to cart!`);
}

// Remove product from cart
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;
    
    const item = cart[itemIndex];
    cartCount -= item.quantity;
    cart.splice(itemIndex, 1);
    
    updateCartDisplay();
    showNotification(`${item.title} removed from cart!`);
}

// Update cart display
function updateCartDisplay() {
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = cartCount > 0 ? 'flex' : 'none';
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #00ff41, #00cc33);
        color: #0a0a0a;
        padding: 1rem 2rem;
        border-radius: 5px;
        font-family: 'Orbitron', monospace;
        font-weight: 600;
        z-index: 3000;
        box-shadow: 0 0 20px rgba(0, 255, 65, 0.5);
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeProductModal();
        }
    });
    
    // Close modal with escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeProductModal();
        }
    });
    
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
    
    // Search functionality
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = prompt('Enter search term:');
            if (searchTerm) {
                searchProducts(searchTerm);
            }
        });
    }
    
    // Cart button click
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            showCartModal();
        });
    }
    
    // Hero buttons
    const exploreBtn = document.querySelector('.btn-primary');
    if (exploreBtn && exploreBtn.textContent === 'Explore Records') {
        exploreBtn.addEventListener('click', function() {
            document.getElementById('products').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    const demoBtn = document.querySelector('.btn-secondary');
    if (demoBtn && demoBtn.textContent === 'Watch Demo') {
        demoBtn.addEventListener('click', function() {
            showNotification('Demo video would play here!');
        });
    }
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Message sent successfully!');
            this.reset();
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter');
    if (newsletterForm) {
        const subscribeBtn = newsletterForm.querySelector('button');
        if (subscribeBtn) {
            subscribeBtn.addEventListener('click', function() {
                const email = newsletterForm.querySelector('input').value;
                if (email) {
                    showNotification('Subscribed to newsletter!');
                    newsletterForm.querySelector('input').value = '';
                }
            });
        }
    }
}

// Search products
function searchProducts(searchTerm) {
    const filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.genre.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (filteredProducts.length === 0) {
        showNotification('No products found matching your search.');
        return;
    }
    
    // Display search results
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">
                <span class="product-emoji">${product.image}</span>
            </div>
            <div class="product-info">
                <h3>${product.title}</h3>
                <p class="product-artist">${product.artist}</p>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                </div>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    showNotification(`Found ${filteredProducts.length} product(s) matching "${searchTerm}"`);
}

// Show cart modal
function showCartModal() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const cartModalContent = `
        <div class="cart-modal">
            <h2>Shopping Cart</h2>
            <div class="cart-items">
                ${cart.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <h4>${item.title}</h4>
                            <p>${item.artist}</p>
                            <div class="cart-item-controls">
                                <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                                <span>${item.quantity}</span>
                                <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                            </div>
                        </div>
                        <div class="cart-item-price">
                            $${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
            <div class="cart-total">
                <h3>Total: $${cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}</h3>
            </div>
            <div class="cart-actions">
                <button class="btn-primary" onclick="checkout()">Checkout</button>
                <button class="btn-secondary" onclick="closeCartModal()">Continue Shopping</button>
            </div>
        </div>
    `;
    
    modalContent.innerHTML = cartModalContent;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Update cart quantity
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    cartCount += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartDisplay();
    }
}

// Close cart modal
function closeCartModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Checkout
function checkout() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`Checkout complete! Total: $${total.toFixed(2)}`);
    
    // Clear cart
    cart = [];
    cartCount = 0;
    updateCartDisplay();
    closeCartModal();
}

// Genre filtering
function filterByGenre(genre) {
    const filteredProducts = products.filter(product => 
        product.genre.toLowerCase() === genre.toLowerCase()
    );
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">
                <span class="product-emoji">${product.image}</span>
            </div>
            <div class="product-info">
                <h3>${product.title}</h3>
                <p class="product-artist">${product.artist}</p>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                </div>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    showNotification(`Showing ${genre} records`);
}

// Add genre click handlers
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to genre cards
    const genreCards = document.querySelectorAll('.genre-card');
    genreCards.forEach(card => {
        const genreName = card.querySelector('h3').textContent;
        card.addEventListener('click', () => filterByGenre(genreName));
    });
});

// Parallax scrolling effect
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-bg');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add some additional CSS for the modal and cart styles
const additionalStyles = `
    .modal-product {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        align-items: center;
    }
    
    .modal-product-image {
        text-align: center;
    }
    
    .product-emoji-large {
        font-size: 8rem;
        display: block;
        margin-bottom: 1rem;
    }
    
    .modal-artist {
        color: var(--text-gray);
        font-size: 1.2rem;
        margin-bottom: 1rem;
    }
    
    .modal-rating {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }
    
    .rating-text {
        color: var(--text-gray);
        font-size: 0.9rem;
    }
    
    .modal-details {
        background: var(--accent-black);
        padding: 1rem;
        border-radius: 10px;
        margin-bottom: 1rem;
    }
    
    .modal-details p {
        margin-bottom: 0.5rem;
        color: var(--text-gray);
    }
    
    .modal-price {
        color: var(--bright-green);
        font-weight: bold;
        font-size: 1.2rem;
    }
    
    .modal-description {
        color: var(--text-white);
        line-height: 1.6;
        margin-bottom: 2rem;
    }
    
    .modal-actions {
        display: flex;
        gap: 1rem;
    }
    
    .cart-modal {
        max-width: 600px;
    }
    
    .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        background: var(--accent-black);
        border-radius: 10px;
        margin-bottom: 1rem;
        border: 1px solid rgba(0, 255, 65, 0.2);
    }
    
    .cart-item-info h4 {
        color: var(--text-white);
        margin-bottom: 0.5rem;
    }
    
    .cart-item-info p {
        color: var(--text-gray);
        margin-bottom: 0.5rem;
    }
    
    .cart-item-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .cart-item-controls button {
        background: var(--bright-green);
        color: var(--primary-black);
        border: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        cursor: pointer;
        font-weight: bold;
    }
    
    .cart-item-controls span {
        color: var(--text-white);
        font-weight: bold;
        min-width: 30px;
        text-align: center;
    }
    
    .cart-item-price {
        color: var(--bright-green);
        font-weight: bold;
        font-size: 1.2rem;
    }
    
    .remove-item {
        background: transparent;
        border: none;
        color: #ff4444;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 5px;
        transition: all 0.3s ease;
    }
    
    .remove-item:hover {
        background: rgba(255, 68, 68, 0.1);
    }
    
    .cart-total {
        text-align: center;
        margin: 2rem 0;
        padding: 1rem;
        background: var(--accent-black);
        border-radius: 10px;
        border: 1px solid var(--bright-green);
    }
    
    .cart-total h3 {
        color: var(--bright-green);
        font-size: 1.5rem;
    }
    
    .cart-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
    }
    
    .cart-actions .btn-primary,
    .cart-actions .btn-secondary {
        flex: 1;
        max-width: 200px;
    }
    
    @media (max-width: 768px) {
        .modal-product {
            grid-template-columns: 1fr;
            text-align: center;
        }
        
        .modal-actions {
            flex-direction: column;
        }
        
        .cart-item {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
        }
        
        .cart-actions {
            flex-direction: column;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
