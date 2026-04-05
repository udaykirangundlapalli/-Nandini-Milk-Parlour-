// --- 1. LOCAL DATA (Sourced directly from J R MILK PRODUCTS Excel Sheets) ---
const allProducts = [
    // --- Milk Varieties ---
    { id: 1, title: "Nandini Green Milk (200ml)", category: "Milk", price: 13, snippet: "Toned Milk, 200ml pouch.", image: "images/milk_green_small.jpg", details: "Standard toned milk for daily use." },
    { id: 2, title: "Nandini Green Milk (500ml)", category: "Milk", price: 27, snippet: "Toned Milk, 500ml pouch.", image: "images/milk_green_500.jpg", details: "Standard toned milk for daily use." },
    { id: 3, title: "Nandini Green Milk (1 Ltr)", category: "Milk", price: 52, snippet: "Toned Milk, 1 Litre pouch.", image: "images/milk_green_big.jpg", details: "Standard toned milk family pack." },
    { id: 4, title: "Nandini Orange Milk (200ml)", category: "Milk", price: 13, snippet: "Cow Milk, 200ml pouch.", image: "images/milk_orange_small.jpg", details: "Rich cow milk." },
    { id: 5, title: "Nandini Orange Milk (500ml)", category: "Milk", price: 27, snippet: "Cow Milk, 500ml pouch.", image: "images/milk_orange_500.jpg", details: "Rich cow milk." },
    { id: 7, title: "Nandini Blue Milk (500ml)", category: "Milk", price: 24, snippet: "Standardized Milk, 500ml pouch.", image: "images/milk_blue_500.jpg", details: "Standardized milk perfect for tea and coffee." },
    
    // --- Curd & Ghee (Dairy) ---
    { id: 8, title: "Nandini Curd (200ml)", category: "Dairy", price: 13, snippet: "Fresh Curd, 200ml pouch.", image: "images/curd_small.jpg", details: "Thick and tasty naturally set curd." },
    { id: 9, title: "Nandini Curd (500ml)", category: "Dairy", price: 28, snippet: "Fresh Curd, 500ml pouch.", image: "images/curd_500.jpg", details: "Thick and tasty naturally set curd." },
    { id: 10, title: "Nandini Curd (1 Ltr)", category: "Dairy", price: 54, snippet: "Fresh Curd, 1 Litre pouch.", image: "images/curd_big.jpg", details: "Thick and tasty naturally set curd." },
    { id: 11, title: "Pure Cow Ghee (200ml)", category: "Dairy", price: 135, snippet: "Pure Cow Ghee pack.", image: "images/ghee_200.jpg", details: "Aromatic pure cow ghee." },
    { id: 12, title: "Pure Cow Ghee (500ml)", category: "Dairy", price: 304, snippet: "Pure Cow Ghee pack.", image: "images/ghee_500.jpg", details: "Aromatic pure cow ghee." },
    { id: 13, title: "Pure Cow Ghee (1 Ltr)", category: "Dairy", price: 607, snippet: "Pure Cow Ghee pack.", image: "images/ghee_1ltr.jpg", details: "Aromatic pure cow ghee in a large family pack." },

    // --- Sweets & Ice Cream ---
    { id: 14, title: "Dharwad Peda (250g)", category: "Sweets", price: 107, snippet: "Authentic Dharwad Peda box.", image: "images/peda.jpg", details: "Delicious traditional Karnataka sweet made from caramelized milk." },
    { id: 15, title: "Rasgulla Tin (500g)", category: "Sweets", price: 128, snippet: "Spongy Rasgullas in sugar syrup.", image: "images/rasgulla_tin.jpg", details: "Juicy Bengali sweet in a sealed tin." },
   
    
    // --- Pantry & Extras ---
    { id: 16, title: "Idli-Dosa Batter (450g)", category: "Pantry", price: 31, snippet: "Fresh ready-to-cook batter.", image: "images/batter_450.jpg", details: "Perfectly fermented batter for soft idlis and crispy dosas." },
    { id: 17, title: "Idli-Dosa Batter (900g)", category: "Pantry", price: 61, snippet: "Fresh ready-to-cook batter family pack.", image: "images/batter_900.jpg", details: "Perfectly fermented batter for soft idlis and crispy dosas." },
    { id: 18, title: "Mixed Fruit Jam Tin (500g)", category: "Pantry", price: 128, snippet: "Sweet fruit jam tin.", image: "images/jam_tin.jpg", details: "Delicious mixed fruit jam, perfect for bread and chapati." },
    { id: 19, title: "Premium Cashew Nuts", category: "Pantry", price: 192, snippet: "High-quality raw cashews.", image: "images/cashew.jpg", details: "Crunchy premium cashews for snacking and cooking." },
    { id: 20, title: "Mixed Dry Fruits", category: "Pantry", price: 166, snippet: "Assorted healthy dry fruits.", image: "images/dry_fruits.jpg", details: "A nutritious mix of premium dry fruits." },
    { id: 21, title: "Badam Drink Mix", category: "Pantry", price: 383, snippet: "Badam milk powder mix.", image: "images/badam_powder.jpg", details: "Delicious and healthy badam drink mix powder." },

    // --- Ice Creams (NEW - Update prices from your images!) ---
    { id: 22, title: "Vanilla Ice Cream Cup", category: "Ice Cream", price: 10, snippet: "Classic vanilla cup.", image: "images/icecream_vanilla_cup.jpg", details: "Creamy vanilla ice cream in a small cup." },
    { id: 23, title: "Vanilla Ice Cream Small Cup", category: "Ice Cream", price: 5, snippet: "Classic vanilla cup.", image: "images/icecream_vanilla_cup.jpg", details: "Creamy vanilla ice cream in a small cup." },
    { id: 24, title: "Strawberry Ice Cream Cup", category: "Ice Cream", price: 15, snippet: "Fruity strawberry cup.", image: "images/icecream_straw_cup.jpg", details: "Sweet strawberry ice cream." },
    { id: 25, title: "Butterscotch Cone", category: "Ice Cream", price: 35, snippet: "Crunchy butterscotch cone.", image: "images/bc_cone.jpg", details: "Crispy cone filled with butterscotch ice cream and nuts." },
    { id: 26, title: "Chocolate Cone", category: "Ice Cream", price: 35, snippet: "Chocolate overload cone.", image: "images/icecream_cone.jpg", details: "Crispy cone with chocolate ice cream and choco chips." },
    { id: 27, title: "Mango Ice Cream (500ml)", category: "Ice Cream", price: 120, snippet: "Real mango family pack.", image: "images/icecream_stick.jpg", details: "Refreshing mango ice cream in a family-sized tub." },
    { id: 28, title: "Pista Ice Cream (500ml)", category: "Ice Cream", price: 120, snippet: "Pista flavor family pack.", image: "images/icecream_tub.jpg", details: "Rich pista ice cream in a family-sized tub." },
    { id: 29, title: "Black Current Ice Cream (500ml)", category: "Ice Cream", price: 140, snippet: "Black current family pack.", image: "images/Bc_icecream_tub.jpg", details: "Tangy and sweet black current ice cream." },
    { id: 30, title: "Cassata Slice", category: "Ice Cream", price: 40, snippet: "Multi-layered ice cream slice.", image: "images/icecream_cassata.jpg", details: "Colorful layers of ice cream with cake and nuts." },
    { id: 31, title: "Vanilla Family Pack (1 Ltr)", category: "Ice Cream", price: 150, snippet: "Large vanilla tub.", image: "images/vanilla_Family_pack.jpg", details: "Perfect for parties and family gatherings." },
    
];

const state = {
    activeCategory: "All",
    searchTerm: ""
};

const searchResultsEl = document.getElementById("searchResults");
const favoritesResultsEl = document.getElementById("favoritesResults");
const searchInputEl = document.getElementById("searchInput");
const navToggleEl = document.getElementById("navToggle");
const navEl = document.getElementById("primaryNav");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver;

// --- 2. FAVORITES LOGIC ---
const getFavorites = () => JSON.parse(localStorage.getItem("nandini_favorites")) || [];
const isFavorite = (id) => getFavorites().some(fav => fav.id === id);

const updateFavCount = () => {
    document.getElementById("favCount").innerText = getFavorites().length;
};

const getFilteredProducts = () => {
    return allProducts.filter(product => {
        const matchesCategory = state.activeCategory === "All" || product.category === state.activeCategory;
        const term = state.searchTerm.trim().toLowerCase();
        const matchesSearch = !term
            || product.title.toLowerCase().includes(term)
            || product.category.toLowerCase().includes(term)
            || product.snippet.toLowerCase().includes(term);

        return matchesCategory && matchesSearch;
    });
};

const revealAnimatedElements = (root = document) => {
    const animatedItems = root.querySelectorAll(".fade-in, .slide-up, .reveal-on-scroll");

    if (prefersReducedMotion) {
        animatedItems.forEach((item) => item.classList.add("is-visible"));
        return;
    }

    animatedItems.forEach((item, index) => {
        item.style.transitionDelay = `${Math.min(index * 60, 240)}ms`;
        if (root !== document) {
            item.classList.add("is-visible");
        } else if (revealObserver) {
            revealObserver.observe(item);
        }
    });
};

window.toggleFavorite = (id, btnElement) => {
    let favorites = getFavorites();
    if (isFavorite(id)) {
        favorites = favorites.filter(fav => fav.id !== id);
        btnElement.classList.remove("active");
    } else {
        const product = allProducts.find(p => p.id === id);
        if(product) favorites.push(product);
        btnElement.classList.add("active");
    }
    localStorage.setItem("nandini_favorites", JSON.stringify(favorites));
    updateFavCount();
    renderFavoriteResults();
};

// --- 3. UI RENDERING ---
const renderCards = (dataArray, containerEl, emptyMessage = "No products found.") => {
    if (!containerEl) return;
    containerEl.innerHTML = "";
    
    if (dataArray.length === 0) {
        containerEl.innerHTML = `<div class="col-12 text-center mt-5"><p class="text-muted-custom">${emptyMessage}</p></div>`;
        return;
    }
    
    dataArray.forEach((item, index) => {
        const activeClass = isFavorite(item.id) ? "active" : "";
        
        const cardHTML = `
            <div class="col-md-6 col-lg-4 mb-4 fade-in" style="animation-delay: ${index * 0.05}s">
                <div class="product-card">
                    <div class="price-badge">₹${item.price}</div>
                    <button class="favorite-btn ${activeClass}" onclick="toggleFavorite(${item.id}, this)">♥</button>
                    <img src="${item.image}" alt="${item.title}" class="card-img-top" loading="lazy">
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <h5 class="font-weight-bold mb-2" style="color: var(--text-main);">${item.title}</h5>
                        <p class="small text-muted mb-4">${item.snippet}</p>
                        <div class="mt-auto d-flex gap-2">
                            <button onclick="openDetails(${item.id})" type="button" class="btn-primary-custom btn-sm w-100">Details</button>
                        </div>
                    </div>
                </div>
            </div>`;
        containerEl.insertAdjacentHTML("beforeend", cardHTML);

        const latestCard = containerEl.lastElementChild;
        if (latestCard) {
            const priceBadge = latestCard.querySelector(".price-badge");
            const favoriteButton = latestCard.querySelector(".favorite-btn");

            if (priceBadge) {
                priceBadge.textContent = `Rs ${item.price}`;
            }

            if (favoriteButton) {
                favoriteButton.textContent = "♥";
                favoriteButton.type = "button";
                favoriteButton.textContent = String.fromCharCode(9829);
                favoriteButton.setAttribute("aria-label", `Save ${item.title}`);
            }
        }
    });
};

const renderProductResults = () => {
    renderCards(getFilteredProducts(), searchResultsEl, "No matching products found. Try a different name or category.");
    revealAnimatedElements(searchResultsEl);
};

const renderFavoriteResults = () => {
    renderCards(getFavorites(), favoritesResultsEl, "No favorites yet. Save a few products to see them here.");
    revealAnimatedElements(favoritesResultsEl);
};

const setActiveCategory = (category) => {
    state.activeCategory = category;
    document.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.classList.toggle("active", (btn.dataset.category || btn.textContent.trim()) === category);
    });
    renderProductResults();
};

const setupScrollAnimations = () => {
    const animatedItems = document.querySelectorAll(".fade-in, .slide-up, .reveal-on-scroll");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        animatedItems.forEach((item) => item.classList.add("is-visible"));
        return;
    }

    revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px"
    });

    animatedItems.forEach((item) => revealObserver.observe(item));
};

// --- 4. SEARCH & FILTER ---
window.filterCategory = (category) => {
    setActiveCategory(category);
};

// --- 5. MODALS LOGIC ---
window.openDetails = (id) => {
    const product = allProducts.find(p => p.id === id);
    if(product) {
        document.getElementById("detailsTitle").innerText = product.title;
        document.getElementById("detailsImg").src = product.image;
        document.getElementById("detailsImg").alt = product.title;
        document.getElementById("detailsContent").innerHTML = `<strong>Price: ₹${product.price}</strong><br><br>${product.details}`;
        document.getElementById("detailsModal").classList.remove("d-none");
        document.getElementById("detailsContent").innerHTML = `<strong>Price: Rs ${product.price}</strong><br><br>${product.details}`;
    }
};

window.closeModals = () => {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add("d-none"));
};

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeModals();
        closeNavMenu();
    }
});

const closeNavMenu = () => {
    if (!navEl || !navToggleEl) return;
    navEl.classList.remove("nav-open");
    document.body.classList.remove("nav-open");
    navToggleEl.setAttribute("aria-expanded", "false");
};

const openNavMenu = () => {
    if (!navEl || !navToggleEl) return;
    navEl.classList.add("nav-open");
    document.body.classList.add("nav-open");
    navToggleEl.setAttribute("aria-expanded", "true");
};

// --- 6. INITIALIZATION & EFFECTS ---
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".hero-highlight-card, .contact-info-card, .gallery-img, .product-card").forEach((el) => {
        el.classList.add("reveal-on-scroll");
    });

    revealAnimatedElements();
    setupScrollAnimations();
    
    renderProductResults();
    renderFavoriteResults();
    updateFavCount();

    document.querySelectorAll(".filter-pill").forEach((btn, index) => {
        const categories = ["All", "Milk", "Dairy", "Sweets", "Ice Cream", "Pantry"];
        const labels = ["All", "Milk", "Dairy & Ghee", "Sweets", "Ice Cream", "Pantry & Extras"];
        btn.dataset.category = categories[index] || btn.dataset.category || btn.textContent.trim();
        btn.textContent = labels[index] || btn.textContent.trim();
        btn.type = "button";
        btn.onclick = null;
        btn.addEventListener("click", () => setActiveCategory(btn.dataset.category));
    });

    searchInputEl?.addEventListener("input", (e) => {
        state.searchTerm = e.target.value;
        renderProductResults();
    });

    navToggleEl?.addEventListener("click", () => {
        if (navEl?.classList.contains("nav-open")) {
            closeNavMenu();
        } else {
            openNavMenu();
        }
    });

    navEl?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => closeNavMenu());
    });

    const topWhatsAppLink = document.querySelector('#sectionContact a[href*="wa.me"]');
    if (topWhatsAppLink) {
        topWhatsAppLink.textContent = "Chat on WhatsApp";
        topWhatsAppLink.setAttribute("rel", "noopener noreferrer");
    }

    const floatingWhatsAppLink = document.querySelector('.whatsapp-float');
    if (floatingWhatsAppLink) {
        floatingWhatsAppLink.href = "https://api.whatsapp.com/send?phone=919019413785&text=Hello%20Nandini%20Parlour,%20I%20would%20like%20to%20know%20more%20about%20your%20products.";
        floatingWhatsAppLink.setAttribute("rel", "noopener noreferrer");
    }

    const footerText = document.querySelector("footer .text-muted-custom");
    if (footerText) {
        footerText.textContent = "© 2026 Nandini Milk Parlour. Built by G Uday Kiran.";
    }

    const themeToggleBtn = document.getElementById("themeToggle");
    const docHTML = document.documentElement;

    const syncThemeLabel = () => {
        const darkModeEnabled = docHTML.getAttribute("data-theme") === "dark";
        themeToggleBtn.textContent = darkModeEnabled ? "Light" : "Dark";
        themeToggleBtn.setAttribute("aria-label", darkModeEnabled ? "Switch to light mode" : "Switch to dark mode");
    };
    
    if (localStorage.getItem("theme") === "dark") {
        docHTML.setAttribute("data-theme", "dark");
        themeToggleBtn.textContent = "☀️";
    }

    syncThemeLabel();

    themeToggleBtn.addEventListener("click", () => {
        if (docHTML.getAttribute("data-theme") === "dark") {
            docHTML.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
            themeToggleBtn.textContent = "🌙";
        } else {
            docHTML.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            themeToggleBtn.textContent = "☀️";
        }
    });

    themeToggleBtn.addEventListener("click", syncThemeLabel);
    syncThemeLabel();

    const typewriterEl = document.getElementById("typewriter-text");
    const textToType = "Fresh Dairy Every Day";
    let charIndex = 0;
    const typeWriter = () => {
        if (charIndex < textToType.length) {
            typewriterEl.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 100);
        }
    };
    setTimeout(typeWriter, 500);

    if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 60, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#ffffff" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": true },
                "size": { "value": 7, "random": true },
                "line_linked": { "enable": false },
                "move": { "enable": true, "speed": 1.5, "direction": "top", "out_mode": "out" }
            },
            "interactivity": { "events": { "onhover": { "enable": true, "mode": "repulse" } } },
            "retina_detect": true
        });
    }

    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', (e) => {
            document.getElementById('lightboxImg').src = e.target.src;
            document.getElementById('lightboxModal').classList.remove('d-none');
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModals();
            }
        });
    });

    const mapCloseBtn = document.querySelector('#mapModal .close-btn');
    if (mapCloseBtn) {
        mapCloseBtn.type = 'button';
        mapCloseBtn.setAttribute('aria-label', 'Close map modal');
        mapCloseBtn.textContent = String.fromCharCode(215);
    }

    const detailsCloseBtn = document.querySelector('#detailsModal .close-btn');
    if (detailsCloseBtn) {
        detailsCloseBtn.type = 'button';
        detailsCloseBtn.setAttribute('aria-label', 'Close details modal');
        detailsCloseBtn.textContent = String.fromCharCode(215);
        detailsCloseBtn.textContent = '×';
    }

    const lightboxCloseBtn = document.querySelector('#lightboxModal .close-btn');
    if (lightboxCloseBtn) {
        lightboxCloseBtn.type = 'button';
        lightboxCloseBtn.setAttribute('aria-label', 'Close gallery preview');
        lightboxCloseBtn.textContent = String.fromCharCode(215);
        lightboxCloseBtn.textContent = '×';
    }

    document.querySelectorAll('#mapModal .close-btn, #detailsModal .close-btn, #lightboxModal .close-btn').forEach((btn) => {
        btn.textContent = String.fromCharCode(215);
    });

    document.querySelectorAll("footer .text-muted-custom").forEach((footerCopy) => {
        footerCopy.textContent = "(c) 2026 Nandini Milk Parlour. Built by G Uday Kiran.";
    });

  // --- WHATSAPP CONTACT FORM FIX ---
    const contactForm = document.getElementById("contactForm");
    
    if (contactForm) {
        // We use onsubmit to overwrite any old ghost listeners
        contactForm.onsubmit = function(e) {
            e.preventDefault(); // Stop page reload
            
            // 1. Grab inputs
            const name = document.getElementById("waName").value;
            const message = document.getElementById("waMessage").value;
            
            // 2. Set your WhatsApp Number (Country code + number, NO spaces or +)
            const phoneNumber = "919019413785"; // <-- CHANGE THIS!
            
            // 3. Format and encode the text safely
            const rawText = `Hello Nandini Parlour, my name is ${name}.\n\n${message}`;
            const encodedText = encodeURIComponent(rawText);
            
            // 4. Create the foolproof API URL
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedText}`;
            
            // 5. Open in a new tab
            window.open(whatsappUrl, '_blank');
            
            // 6. Clear the form for the next user
            e.target.reset();
        };
    }
});
