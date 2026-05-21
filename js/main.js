const whatsappPhone = "919019413785";

const allProducts = [
    { id: 1, title: "Nandini Green Milk (200ml)", category: "Milk", price: 13, snippet: "Toned milk, 200ml pouch.", image: "images/milk_green_small.jpg", details: "Fresh toned milk for daily tea, coffee, and home use." },
    { id: 2, title: "Nandini Green Milk (500ml)", category: "Milk", price: 27, snippet: "Toned milk, 500ml pouch.", image: "images/milk_green_500.jpg", details: "A reliable everyday milk pack for small families and morning routines." },
    { id: 3, title: "Nandini Green Milk (1 Ltr)", category: "Milk", price: 52, snippet: "Toned milk, 1 litre pouch.", image: "images/milk_green_big.jpg", details: "Family pack toned milk for cooking, beverages, and daily consumption." },
    { id: 4, title: "Nandini Orange Milk (200ml)", category: "Milk", price: 13, snippet: "Cow milk, 200ml pouch.", image: "images/milk_orange_small.jpg", details: "Rich cow milk in a compact pack for quick use." },
    { id: 5, title: "Nandini Orange Milk (500ml)", category: "Milk", price: 27, snippet: "Cow milk, 500ml pouch.", image: "images/milk_orange_500.jpg", details: "Rich cow milk suitable for drinking, tea, coffee, and sweets." },
    { id: 7, title: "Nandini Blue Milk (500ml)", category: "Milk", price: 24, snippet: "Standardized milk, 500ml pouch.", image: "images/milk_blue_500.jpg", details: "Standardized milk that works well for tea, coffee, and everyday cooking." },
    { id: 8, title: "Nandini Curd (200ml)", category: "Dairy", price: 13, snippet: "Fresh curd, 200ml pouch.", image: "images/curd_small.jpg", details: "Thick, tasty curd for meals, snacks, and quick sides." },
    { id: 9, title: "Nandini Curd (500ml)", category: "Dairy", price: 28, snippet: "Fresh curd, 500ml pouch.", image: "images/curd_500.jpg", details: "Fresh curd pack for regular home use." },
    { id: 10, title: "Nandini Curd (1 Ltr)", category: "Dairy", price: 54, snippet: "Fresh curd, 1 litre pouch.", image: "images/curd_big.jpg", details: "Large curd pack for families, cooking, and gatherings." },
    { id: 11, title: "Pure Cow Ghee (200ml)", category: "Dairy", price: 135, snippet: "Pure cow ghee pack.", image: "images/ghee_200.jpg", details: "Aromatic cow ghee for cooking, sweets, and daily meals." },
    { id: 12, title: "Pure Cow Ghee (500ml)", category: "Dairy", price: 304, snippet: "Pure cow ghee pack.", image: "images/ghee_500.jpg", details: "Medium pack of aromatic cow ghee for regular kitchen use." },
    { id: 13, title: "Pure Cow Ghee (1 Ltr)", category: "Dairy", price: 607, snippet: "Pure cow ghee family pack.", image: "images/ghee_1ltr.jpg", details: "Large family pack of aromatic cow ghee." },
    { id: 14, title: "Dharwad Peda (250g)", category: "Sweets", price: 107, snippet: "Traditional Dharwad peda box.", image: "images/peda.jpg", details: "Classic Karnataka sweet made from caramelized milk." },
    { id: 15, title: "Rasgulla Tin (500g)", category: "Sweets", price: 128, snippet: "Rasgullas in sugar syrup.", image: "images/rasgulla_tin.jpg", details: "Soft rasgullas packed in a sealed tin." },
    { id: 16, title: "Idli-Dosa Batter (450g)", category: "Pantry", price: 31, snippet: "Ready-to-cook batter.", image: "images/batter_450.jpg", details: "Fermented batter for soft idlis and crisp dosas." },
    { id: 17, title: "Idli-Dosa Batter (900g)", category: "Pantry", price: 61, snippet: "Family pack batter.", image: "images/batter_900.jpg", details: "Larger batter pack for family breakfasts." },
    { id: 18, title: "Mixed Fruit Jam Tin (500g)", category: "Pantry", price: 128, snippet: "Sweet mixed fruit jam.", image: "images/jam_tin.jpg", details: "Mixed fruit jam for bread, chapati, and snacks." },
    { id: 19, title: "Premium Cashew Nuts", category: "Pantry", price: 192, snippet: "High-quality raw cashews.", image: "images/cashew.jpg", details: "Premium cashews for snacking, sweets, and cooking." },
    { id: 20, title: "Mixed Dry Fruits", category: "Pantry", price: 166, snippet: "Assorted dry fruits.", image: "images/dry_fruits.jpg", details: "A nutritious dry fruit mix for everyday snacking." },
    { id: 21, title: "Badam Drink Mix", category: "Pantry", price: 383, snippet: "Badam milk powder mix.", image: "images/badam_powder.jpg", details: "Badam drink mix powder for a rich milk beverage." },
    { id: 22, title: "Vanilla Ice Cream Cup", category: "Ice Cream", price: 10, snippet: "Classic vanilla cup.", image: "images/icecream_vanilla_cup.jpg", details: "Creamy vanilla ice cream in a small cup." },
    { id: 23, title: "Vanilla Ice Cream Small Cup", category: "Ice Cream", price: 5, snippet: "Mini vanilla cup.", image: "images/icecream_vanilla_cup.jpg", details: "Small vanilla cup for a quick treat." },
    { id: 24, title: "Strawberry Ice Cream Cup", category: "Ice Cream", price: 15, snippet: "Fruity strawberry cup.", image: "images/icecream_straw_cup.jpg", details: "Sweet strawberry ice cream cup." },
    { id: 25, title: "Butterscotch Cone", category: "Ice Cream", price: 35, snippet: "Crunchy butterscotch cone.", image: "images/bc_cone.jPG", details: "Crispy cone with butterscotch ice cream and nutty flavor." },
    { id: 26, title: "Chocolate Cone", category: "Ice Cream", price: 35, snippet: "Chocolate cone.", image: "images/icecream_cone.jpg", details: "Crispy cone with chocolate ice cream." },
    { id: 27, title: "Mango Ice Cream (500ml)", category: "Ice Cream", price: 120, snippet: "Mango family pack.", image: "images/icecream_stick.jpg", details: "Refreshing mango ice cream for sharing." },
    { id: 28, title: "Pista Ice Cream (500ml)", category: "Ice Cream", price: 120, snippet: "Pista family pack.", image: "images/icecream_tub.jpg", details: "Rich pista ice cream in a family-sized pack." },
    { id: 29, title: "Black Currant Ice Cream (500ml)", category: "Ice Cream", price: 140, snippet: "Black currant family pack.", image: "images/Bc_icecream_tub.jpg", details: "Tangy black currant ice cream for a richer dessert." },
    { id: 30, title: "Cassata Slice", category: "Ice Cream", price: 40, snippet: "Layered ice cream slice.", image: "images/icecream_cassata.jpg", details: "Colorful layers of ice cream with cake and nuts." },
    { id: 31, title: "Vanilla Family Pack (1 Ltr)", category: "Ice Cream", price: 150, snippet: "Large vanilla tub.", image: "images/vanilla_Family_pack.jpg", details: "Vanilla ice cream family pack for gatherings." }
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

const getFavorites = () => JSON.parse(localStorage.getItem("nandini_favorites")) || [];
const isFavorite = (id) => getFavorites().some((fav) => fav.id === id);
const rupee = (value) => `Rs ${value}`;

const getProduct = (id) => allProducts.find((product) => product.id === id);

const getOrderUrl = (product) => {
    const message = product
        ? `Hello Nandini Parlour, I would like to order ${product.title} (${rupee(product.price)}).`
        : "Hello Nandini Parlour, I would like to know more about your products.";
    return `https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${encodeURIComponent(message)}`;
};

const updateFavCount = () => {
    const favCountEl = document.getElementById("favCount");
    if (favCountEl) favCountEl.innerText = getFavorites().length;
};

const getFilteredProducts = () => {
    return allProducts.filter((product) => {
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
        item.style.transitionDelay = `${Math.min(index * 45, 180)}ms`;
        if (root !== document) {
            requestAnimationFrame(() => item.classList.add("is-visible"));
        } else if (revealObserver) {
            revealObserver.observe(item);
        }
    });
};

window.toggleFavorite = (id, btnElement) => {
    let favorites = getFavorites();

    if (isFavorite(id)) {
        favorites = favorites.filter((fav) => fav.id !== id);
        btnElement.classList.remove("active");
        btnElement.setAttribute("aria-pressed", "false");
    } else {
        const product = getProduct(id);
        if (product) favorites.push(product);
        btnElement.classList.add("active");
        btnElement.setAttribute("aria-pressed", "true");
    }

    localStorage.setItem("nandini_favorites", JSON.stringify(favorites));
    updateFavCount();
    renderFavoriteResults();
};

window.orderProduct = (id) => {
    const product = getProduct(id);
    window.open(getOrderUrl(product), "_blank", "noopener,noreferrer");
};

const renderCards = (dataArray, containerEl, emptyMessage = "No products found.") => {
    if (!containerEl) return;

    if (dataArray.length === 0) {
        containerEl.innerHTML = `
            <div class="col-12 text-center mt-4">
                <div class="empty-state">
                    <p class="text-muted-custom mb-0">${emptyMessage}</p>
                </div>
            </div>
        `;
        return;
    }

    containerEl.innerHTML = dataArray.map((item, index) => {
        const activeClass = isFavorite(item.id) ? "active" : "";
        const ariaPressed = isFavorite(item.id) ? "true" : "false";

        return `
            <div class="col-md-6 col-lg-4 mb-4 fade-in" style="transition-delay: ${Math.min(index * 45, 180)}ms">
                <article class="product-card">
                    <div class="price-badge">${rupee(item.price)}</div>
                    <div class="product-category-badge">${item.category}</div>
                    <button class="favorite-btn ${activeClass}" type="button" onclick="toggleFavorite(${item.id}, this)" aria-label="Save ${item.title}" aria-pressed="${ariaPressed}">&#9829;</button>
                    <img src="${item.image}" alt="${item.title}" class="card-img-top" loading="lazy">
                    <div class="p-4 d-flex flex-column flex-grow-1">
                        <h5 class="font-weight-bold mb-2">${item.title}</h5>
                        <p class="small text-muted mb-4">${item.snippet}</p>
                        <div class="product-actions mt-auto">
                            <button onclick="openDetails(${item.id})" type="button" class="btn-secondary-custom">Details</button>
                            <button onclick="orderProduct(${item.id})" type="button" class="btn-primary-custom">Order</button>
                        </div>
                    </div>
                </article>
            </div>
        `;
    }).join("");
};

const renderProductResults = () => {
    renderCards(getFilteredProducts(), searchResultsEl, "No matching products found. Try another product name or category.");
    revealAnimatedElements(searchResultsEl);
};

const renderFavoriteResults = () => {
    renderCards(getFavorites(), favoritesResultsEl, "No favorites yet. Save products with the heart button and they will appear here.");
    revealAnimatedElements(favoritesResultsEl);
};

const setActiveCategory = (category) => {
    state.activeCategory = category;
    document.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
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
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px"
    });

    animatedItems.forEach((item) => revealObserver.observe(item));
};

window.filterCategory = (category) => {
    setActiveCategory(category);
};

window.openDetails = (id) => {
    const product = getProduct(id);
    if (!product) return;

    document.getElementById("detailsTitle").innerText = product.title;
    document.getElementById("detailsImg").src = product.image;
    document.getElementById("detailsImg").alt = product.title;
    document.getElementById("detailsContent").innerHTML = `<strong>Price: ${rupee(product.price)}</strong><br><br>${product.details}`;
    document.getElementById("detailsModal").classList.remove("d-none");
};

window.closeModals = () => {
    document.querySelectorAll(".modal-overlay").forEach((modal) => modal.classList.add("d-none"));
};

window.openMapModal = () => {
    document.getElementById("mapModal")?.classList.remove("d-none");
};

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

const setupTheme = () => {
    const themeToggleBtn = document.getElementById("themeToggle");
    const docHTML = document.documentElement;
    if (!themeToggleBtn) return;

    const syncThemeLabel = () => {
        const darkModeEnabled = docHTML.getAttribute("data-theme") === "dark";
        themeToggleBtn.textContent = darkModeEnabled ? "Light" : "Dark";
        themeToggleBtn.setAttribute("aria-label", darkModeEnabled ? "Switch to light mode" : "Switch to dark mode");
    };

    if (localStorage.getItem("theme") === "dark") {
        docHTML.setAttribute("data-theme", "dark");
    }

    syncThemeLabel();

    themeToggleBtn.addEventListener("click", () => {
        if (docHTML.getAttribute("data-theme") === "dark") {
            docHTML.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
        } else {
            docHTML.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        }
        syncThemeLabel();
    });
};

const setupTypewriter = () => {
    const typewriterEl = document.getElementById("typewriter-text");
    if (!typewriterEl) return;

    const textToType = "Fresh Dairy Every Day";
    let charIndex = 0;

    const typeWriter = () => {
        if (charIndex < textToType.length) {
            typewriterEl.textContent += textToType.charAt(charIndex);
            charIndex++;
            window.setTimeout(typeWriter, 70);
        }
    };

    window.setTimeout(typeWriter, 350);
};

const setupParticles = () => {
    if (typeof particlesJS === "undefined" || !document.getElementById("particles-js") || prefersReducedMotion) return;

    particlesJS("particles-js", {
        particles: {
            number: { value: 34, density: { enable: true, value_area: 900 } },
            color: { value: "#ffffff" },
            shape: { type: "circle" },
            opacity: { value: 0.32, random: true },
            size: { value: 5, random: true },
            line_linked: { enable: false },
            move: { enable: true, speed: 1.1, direction: "top", out_mode: "out" }
        },
        interactivity: { events: { onhover: { enable: true, mode: "repulse" } } },
        retina_detect: true
    });
};

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModals();
        closeNavMenu();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    setupScrollAnimations();
    revealAnimatedElements();
    renderProductResults();
    renderFavoriteResults();
    updateFavCount();
    setupTheme();
    setupTypewriter();
    setupParticles();

    document.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.type = "button";
        btn.addEventListener("click", () => setActiveCategory(btn.dataset.category));
    });

    searchInputEl?.addEventListener("input", (event) => {
        state.searchTerm = event.target.value;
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
        link.addEventListener("click", closeNavMenu);
    });

    document.querySelectorAll(".gallery-img").forEach((img) => {
        img.addEventListener("click", (event) => {
            const lightboxImg = document.getElementById("lightboxImg");
            if (!lightboxImg) return;
            lightboxImg.src = event.currentTarget.src;
            lightboxImg.alt = event.currentTarget.alt;
            document.getElementById("lightboxModal")?.classList.remove("d-none");
        });
    });

    document.querySelectorAll(".modal-overlay").forEach((modal) => {
        modal.addEventListener("click", (event) => {
            if (event.target === modal) closeModals();
        });
    });

    document.querySelectorAll("#mapModal .close-btn, #detailsModal .close-btn, #lightboxModal .close-btn").forEach((btn) => {
        btn.type = "button";
        btn.textContent = String.fromCharCode(215);
    });

    const floatingWhatsAppLink = document.querySelector(".whatsapp-float");
    if (floatingWhatsAppLink) {
        floatingWhatsAppLink.href = getOrderUrl();
    }

    const contactForm = document.getElementById("contactForm");
    contactForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("waName").value.trim();
        const message = document.getElementById("waMessage").value.trim();
        const rawText = `Hello Nandini Parlour, my name is ${name}.\n\n${message}`;
        window.open(`https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${encodeURIComponent(rawText)}`, "_blank", "noopener,noreferrer");
        event.target.reset();
    });
});
