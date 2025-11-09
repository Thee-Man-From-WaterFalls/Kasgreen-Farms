// Blog Data
const blogPosts = [
    {
        id: 1,
        title: "5 Essential Tips for Growing Premium Nakonde Rice",
        category: "farming",
        excerpt: "Learn the secrets behind cultivating high-quality Nakonde rice that meets international standards. From soil preparation to harvest timing.",
        content: "Nakonde rice cultivation requires specific techniques to achieve premium quality. Here are our top 5 tips...",
        image: "IMG-20251014-WA0013.jpg",
        author: "James Mwape",
        date: "2024-10-10",
        readTime: "5 min read"
    },
    {
        id: 2,
        title: "Traditional Zambian Rice Recipes Using Nakonde Rice",
        category: "recipes",
        excerpt: "Discover delicious traditional Zambian dishes that showcase the unique flavor and texture of Nakonde rice.",
        content: "Nakonde rice's superior quality makes it perfect for traditional Zambian cuisine...",
        image: "IMG-20251014-WA0017.jpg",
        author: "Grace Banda",
        date: "2024-10-08",
        readTime: "7 min read"
    },
    {
        id: 3,
        title: "Sustainable Farming Practices at Kasgreen Farms",
        category: "sustainability",
        excerpt: "How we're implementing eco-friendly farming methods to protect the environment while maintaining high crop yields.",
        content: "Sustainability is at the heart of everything we do at Kasgreen Farms...",
        image: "IMG-20251014-WA0015.jpg",
        author: "Peter Kasongo",
        date: "2024-10-05",
        readTime: "6 min read"
    },
    {
        id: 4,
        title: "Supporting Local Farmers: Our Community Impact",
        category: "community",
        excerpt: "Learn how Kasgreen Farms is empowering local farming communities and creating sustainable livelihoods.",
        content: "Our partnership with local farmers has transformed lives and communities...",
        image: "IMG-20251014-WA0016.jpg",
        author: "Mary Chilufya",
        date: "2024-10-03",
        readTime: "4 min read"
    },
    {
        id: 5,
        title: "Healthy Chicken Recipes for the Whole Family",
        category: "recipes",
        excerpt: "Nutritious and delicious chicken recipes using our fresh broiler chickens. Perfect for family meals.",
        content: "Our free-range broiler chickens are perfect for healthy family cooking...",
        image: "IMG-20251014-WA0018.jpg",
        author: "Sarah Mulenga",
        date: "2024-09-30",
        readTime: "8 min read"
    },
    {
        id: 6,
        title: "Water Conservation Techniques in Rice Farming",
        category: "sustainability",
        excerpt: "Innovative water management strategies that reduce consumption while maintaining rice quality.",
        content: "Water is precious in agriculture. Here's how we're conserving it...",
        image: "IMG-20251014-WA0019.jpg",
        author: "John Phiri",
        date: "2024-09-28",
        readTime: "5 min read"
    },
    {
        id: 7,
        title: "From Farm to Table: Our Quality Assurance Process",
        category: "farming",
        excerpt: "Discover the rigorous quality control measures that ensure every product meets our high standards.",
        content: "Quality starts from the field and continues through every step of our process...",
        image: "IMG-20251014-WA0020.jpg",
        author: "Daniel Tembo",
        date: "2024-09-25",
        readTime: "6 min read"
    },
    {
        id: 8,
        title: "Building Stronger Farming Communities Together",
        category: "community",
        excerpt: "How collaboration between farmers is creating a more resilient agricultural sector in Northern Zambia.",
        content: "Together, we're stronger. Our community initiatives are making a real difference...",
        image: "IMG-20251014-WA0021.jpg",
        author: "Ruth Mwanza",
        date: "2024-09-22",
        readTime: "7 min read"
    }
];

// Product Data
const products = [
    {
        id: 1,
        name: "Nakonde Rice - 1kg",
        category: "rice",
        price: 50,
        image: "WhatsApp Image 2025-10-15 at 13.09.42_8f7c15b7.jpg",
        description: "Premium quality Nakonde rice, perfect for daily meals. Grown in the fertile soils of Northern Zambia.",
        nutritionalInfo: "High in carbohydrates, gluten-free, rich in vitamins and minerals.",
        reviews: [
            { name: "Mary K.", rating: 5, comment: "Excellent quality rice, very tasty!" },
            { name: "John M.", rating: 5, comment: "Best rice I've bought in Zambia." }
        ]
    },
    {
        id: 2,
        name: "Nakonde Rice - 5kg",
        category: "rice",
        price: 240,
        image: "WhatsApp Image 2025-10-15 at 13.25.02_06bbee54.jpg",
        description: "Premium quality Nakonde rice in family size packaging. Great value for larger households.",
        nutritionalInfo: "High in carbohydrates, gluten-free, rich in vitamins and minerals.",
        reviews: [
            { name: "Sarah L.", rating: 5, comment: "Great value for money, feeds the whole family!" }
        ]
    },
    {
        id: 3,
        name: "Nakonde Rice - 10kg",
        category: "rice",
        price: 470,
        image: "IMG-20251014-WA0010.jpg",
        description: "Premium quality Nakonde rice in bulk packaging. Perfect for restaurants and large families.",
        nutritionalInfo: "High in carbohydrates, gluten-free, rich in vitamins and minerals.",
        reviews: [
            { name: "Restaurant Owner", rating: 5, comment: "Perfect for our restaurant needs." }
        ]
    },
    {
        id: 4,
        name: "Fresh Broiler Chicken - Whole",
        category: "chicken",
        price: 80,
        image: "WhatsApp Image 2025-10-15 at 13.25.03_61f8dc6b.jpg",
        description: "Fresh, healthy broiler chickens raised with care. Free from harmful chemicals and antibiotics.",
        nutritionalInfo: "High in protein, low in fat, rich in vitamins B6 and B12.",
        reviews: [
            { name: "Grace M.", rating: 5, comment: "Very fresh and tender chicken!" }
        ]
    },
    {
        id: 5,
        name: "Broiler Chicken Parts - 2kg",
        category: "chicken",
        price: 120,
        image: "WhatsApp Image 2025-10-15 at 13.25.03_65671dbd.jpg",
        description: "Mixed chicken parts including thighs, drumsticks, and wings. Perfect for family meals.",
        nutritionalInfo: "High in protein, contains essential amino acids.",
        reviews: [
            { name: "Peter S.", rating: 4, comment: "Good quality chicken parts." }
        ]
    },
    {
        id: 6,
        name: "Premium Rice - 2kg",
        category: "rice",
        price: 95,
        image: "WhatsApp Image 2025-10-15 at 13.09.24_681bd198.jpg",
        description: "Premium quality Nakonde rice in convenient 2kg packaging for medium-sized families.",
        nutritionalInfo: "High in carbohydrates, gluten-free, rich in vitamins and minerals.",
        reviews: [
            { name: "Alice N.", rating: 5, comment: "Love this premium rice!" }
        ]
    }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('kasgreen-cart')) || [];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const cartCount = document.querySelector('.cart-count');
const cartModal = document.getElementById('cart-modal');
const productModal = document.getElementById('product-modal');
const productsContainer = document.getElementById('products-container');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const priceFilter = document.getElementById('price-filter');
const contactForm = document.getElementById('contact-form');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    displayProducts(products);
    displayBlogPosts(blogPosts);
    updateCartCount();
    setupSmoothScrolling();
    setupHeroImageRotation();
}

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);

    // Search and filters
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);

    // Cart modal
    document.querySelector('.cart-icon').addEventListener('click', openCartModal);
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModal);
    });

    // Cart actions
    document.getElementById('clear-cart').addEventListener('click', clearCart);
    document.getElementById('checkout-btn').addEventListener('click', checkout);

    // Contact form
    contactForm.addEventListener('submit', handleContactForm);

    // Recipe signup form
    const recipeSignupForm = document.getElementById('recipe-signup-form');
    if (recipeSignupForm) {
        recipeSignupForm.addEventListener('submit', handleRecipeSignup);
    }

    // Blog category filters
    document.querySelectorAll('.category-tag').forEach(tag => {
        tag.addEventListener('click', function() {
            const category = this.dataset.category;
            filterBlogPosts(category);
            
            // Update active state
            document.querySelectorAll('.category-tag').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Modal outside click
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            closeModal();
        }
    });

    // Scroll animations
    window.addEventListener('scroll', handleScrollAnimations);

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Smooth Scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
}

// Hero Image Rotation
function setupHeroImageRotation() {
    const heroImg = document.getElementById('hero-img');
    const heroImages = [
        'IMG-20251014-WA0005.jpg',
        'IMG-20251014-WA0008.jpg',
        'IMG-20251014-WA0013.jpg',
        'IMG-20251014-WA0014.jpg'
    ];
    let currentImageIndex = 0;

    setInterval(() => {
        currentImageIndex = (currentImageIndex + 1) % heroImages.length;
        heroImg.src = heroImages[currentImageIndex];
    }, 60000);
}

// Product Display
function displayProducts(productsToShow) {
    productsContainer.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsContainer.innerHTML = '<p class="text-center">No products found matching your criteria.</p>';
        return;
    }

    productsToShow.forEach(product => {
        const productElement = createProductElement(product);
        productsContainer.appendChild(productElement);
    });
}

function createProductElement(product) {
    const productDiv = document.createElement('div');
    productDiv.className = 'product-item fade-in';
    productDiv.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-item-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-item-price">K${product.price}</div>
            <div class="product-actions">
                <button class="btn btn-secondary" onclick="quickView(${product.id})">Quick View</button>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
    return productDiv;
}

// Product Filtering
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedPriceRange = priceFilter.value;

    let filteredProducts = products.filter(product => {
        // Search filter
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);

        // Category filter
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

        // Price filter
        let matchesPrice = true;
        if (selectedPriceRange !== 'all') {
            const price = product.price;
            switch (selectedPriceRange) {
                case '0-50':
                    matchesPrice = price <= 50;
                    break;
                case '50-100':
                    matchesPrice = price > 50 && price <= 100;
                    break;
                case '100+':
                    matchesPrice = price > 100;
                    break;
            }
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    displayProducts(filteredProducts);
}

// Quick View Modal
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-image').src = product.image;
    document.getElementById('modal-product-description').textContent = product.description;
    document.getElementById('modal-product-price').textContent = product.price;
    document.getElementById('modal-quantity').value = 1;

    // Set up add to cart button
    const addToCartBtn = document.getElementById('modal-add-to-cart');
    addToCartBtn.onclick = () => {
        const quantity = parseInt(document.getElementById('modal-quantity').value);
        addToCart(productId, quantity);
        closeModal();
    };

    productModal.style.display = 'block';
}

// Shopping Cart Functions
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    updateCartCount();
    saveCart();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCart();
    displayCartItems();
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartCount();
            saveCart();
            displayCartItems();
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function saveCart() {
    localStorage.setItem('kasgreen-cart', JSON.stringify(cart));
}

function clearCart() {
    cart = [];
    updateCartCount();
    saveCart();
    displayCartItems();
    showNotification('Cart cleared!');
}

// Cart Modal
function openCartModal() {
    displayCartItems();
    cartModal.style.display = 'block';
}

function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center">Your cart is empty</p>';
        cartTotalElement.textContent = '0';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>K${item.price} x ${item.quantity}</p>
                <div style="margin-top: 0.5rem;">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" class="btn btn-secondary" style="padding: 5px 10px; margin-right: 5px;">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" class="btn btn-secondary" style="padding: 5px 10px; margin-left: 5px;">+</button>
                    <button onclick="removeFromCart(${item.id})" class="btn btn-secondary" style="padding: 5px 10px; margin-left: 10px; background: #ff4444;">Remove</button>
                </div>
            </div>
            <div class="cart-item-price">K${itemTotal}</div>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
    });

    cartTotalElement.textContent = total;
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderSummary = cart.map(item => `${item.name} x${item.quantity}`).join('\n');
    
    // Create WhatsApp message
    const whatsappMessage = `Hello Kasgreen Farms! I would like to place an order:\n\n${orderSummary}\n\nTotal: K${total}\n\nPlease confirm availability and delivery details.`;
    const whatsappUrl = `https://wa.me/260977331916?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    showNotification('Redirecting to WhatsApp for order confirmation...');
    closeModal();
}

// Modal Functions
function closeModal() {
    cartModal.style.display = 'none';
    productModal.style.display = 'none';
}

// Contact Form
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    // Create WhatsApp message for contact
    const whatsappMessage = `Hello Kasgreen Farms!

Name: ${name}
Email: ${email}
Subject: ${subject}

Message: ${message}

Contact: kasgreenfarms@gmail.com
Phone: +260 977 331 916`;
    const whatsappUrl = `https://wa.me/260977331916?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    contactForm.reset();
    showNotification('Message sent via WhatsApp!');
}

// Recipe Signup Form
function handleRecipeSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    
    // Store signup in localStorage
    const signups = JSON.parse(localStorage.getItem('kasgreen-recipe-signups')) || [];
    const newSignup = {
        name: name,
        email: email,
        date: new Date().toISOString(),
        id: Date.now()
    };
    
    // Check if email already exists
    const existingSignup = signups.find(signup => signup.email === email);
    if (existingSignup) {
        showNotification('You are already signed up for our recipes!');
        return;
    }
    
    signups.push(newSignup);
    localStorage.setItem('kasgreen-recipe-signups', JSON.stringify(signups));
    
    // Create WhatsApp message for recipe pack
    const whatsappMessage = `Hello Kasgreen Farms! I would like to receive your free recipe pack.

Name: ${name}
Email: ${email}

Please send me your collection of traditional Zambian recipes using Kasgreen Farms products. Thank you!

Contact: kasgreenfarms@gmail.com
Phone: +260 977 331 916`;
    const whatsappUrl = `https://wa.me/260977331916?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    document.getElementById('recipe-signup-form').reset();
    showNotification('Thank you for signing up! We\'ll send your free recipe pack soon.');
}

// Notifications
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2E7D32;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Scroll Animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize fade-in elements
document.addEventListener('DOMContentLoaded', function() {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
});

// Search functionality for featured products
document.addEventListener('DOMContentLoaded', function() {
    const featuredProductButtons = document.querySelectorAll('.featured-products .btn');
    featuredProductButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Scroll to shop section
            document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
            // Filter products based on the featured product
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('h3').textContent;
            if (productTitle.includes('Rice')) {
                categoryFilter.value = 'rice';
            } else if (productTitle.includes('Chicken')) {
                categoryFilter.value = 'chicken';
            }
            filterProducts();
        });
    });
});

// Performance optimization: Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            imageObserver.observe(img);
        });
    }
});

// Error handling for images
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vdCBmb3VuZDwvdGV4dD48L3N2Zz4=';
            this.alt = 'Image not found';
        });
    });
});

// Blog Functions
function displayBlogPosts(postsToShow) {
    const blogGrid = document.getElementById('blog-grid');
    if (!blogGrid) return;
    
    blogGrid.innerHTML = '';
    
    if (postsToShow.length === 0) {
        blogGrid.innerHTML = '<p class="text-center">No blog posts found for this category.</p>';
        return;
    }

    postsToShow.forEach(post => {
        const blogCard = createBlogCard(post);
        blogGrid.appendChild(blogCard);
    });
}

function createBlogCard(post) {
    const blogDiv = document.createElement('div');
    blogDiv.className = 'blog-card fade-in';
    blogDiv.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="blog-image" loading="lazy">
        <div class="blog-content">
            <span class="blog-category">${getCategoryDisplayName(post.category)}</span>
            <h3 class="blog-title">${post.title}</h3>
            <p class="blog-excerpt">${post.excerpt}</p>
            <div class="blog-meta">
                <span>By ${post.author}</span>
                <span>${post.readTime}</span>
            </div>
        </div>
    `;
    
    // Add click event to open blog post (you can expand this to show full content)
    blogDiv.addEventListener('click', () => {
        showBlogPost(post);
    });
    
    return blogDiv;
}

function getCategoryDisplayName(category) {
    const categoryNames = {
        'farming': 'Farming Tips',
        'recipes': 'Recipes',
        'sustainability': 'Sustainability',
        'community': 'Community'
    };
    return categoryNames[category] || category;
}

function filterBlogPosts(category) {
    let filteredPosts;
    
    if (category === 'all') {
        filteredPosts = blogPosts;
    } else {
        filteredPosts = blogPosts.filter(post => post.category === category);
    }
    
    displayBlogPosts(filteredPosts);
}

function showBlogPost(post) {
    // Create a simple modal or alert for now - you can enhance this later
    const message = `${post.title}\n\nBy ${post.author} • ${post.readTime}\n\n${post.content}\n\nWould you like to share this article via WhatsApp?`;
    
    if (confirm(message)) {
        const whatsappMessage = `Check out this article from Kasgreen Farms: "${post.title}" - ${post.excerpt}`;
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');
    }
}
