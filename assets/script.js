/**
 * ==========================================================================
 * Project: Visa Wings Immigration - Main Frontend Engine
 * Handles: Preloader, Scroll Animations, Sticky/Mobile Navbar, Accordions,
 * Counters, Video/Gallery Modals, and Contact Form Integration
 * ==========================================================================
 */

// Preloader hides as soon as the page has fully loaded
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) preloader.classList.add("loaded");
});

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. INITIALIZE AOS (ANIMATE ON SCROLL)
    // ==========================================================================
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,          // Global animation speed in milliseconds
            once: false,             // 'false' allows elements to re-animate when scrolling back up/down
            offset: 120,             // Triggers animations 120px before the element enters view
            easing: 'ease-out-cubic' // Smooth, professional deceleration curve
        });
    } else {
        console.warn("AOS Library is missing. Ensure the script tag is included in index.html");
    }

    // ==========================================================================
    // 2. DYNAMIC STICKY NAVIGATION BAR CONTROL
    // ==========================================================================
    const navbar = document.querySelector(".navbar");
    
    if (navbar) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                // Style updates when user scrolls down
                navbar.style.background = "rgba(255, 255, 255, 0.98)";
                navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
                navbar.style.padding = "5px 0"; // Margins compact slightly for a sleek profile
            } else {
                // Default style when at the very top of the page
                navbar.style.background = "rgba(255, 255, 255, 0.9)";
                navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.05)";
                navbar.style.padding = "15px 0"; // Expands to original padding
            }
        });
    }

    // ==========================================================================
    // 2b. MOBILE NAV: HAMBURGER TOGGLE + TAP-TO-OPEN DROPDOWNS
    // ==========================================================================
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");
    const navOverlay = document.getElementById("navOverlay");

    function closeMobileNav() {
        navToggle && navToggle.classList.remove("open");
        navLinks && navLinks.classList.remove("open");
        navOverlay && navOverlay.classList.remove("show");
        document.querySelectorAll(".nav-item.has-dropdown.open").forEach(i => i.classList.remove("open"));
    }

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            navToggle.classList.toggle("open");
            navLinks.classList.toggle("open");
            navOverlay && navOverlay.classList.toggle("show");
        });
    }
    if (navOverlay) navOverlay.addEventListener("click", closeMobileNav);

    document.querySelectorAll(".nav-item.has-dropdown > a").forEach(link => {
        link.addEventListener("click", (e) => {
            if (window.innerWidth <= 900) {
                e.preventDefault();
                link.parentElement.classList.toggle("open");
            }
        });
    });

    // ==========================================================================
    // 2c. SCROLL-TO-TOP BUTTON
    // ==========================================================================
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
        window.addEventListener("scroll", () => {
            scrollTopBtn.classList.toggle("show", window.scrollY > 400);
        });
        scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // ==========================================================================
    // 2d. ANIMATED STAT COUNTERS (counts up once when scrolled into view)
    // ==========================================================================
    const counters = document.querySelectorAll(".stat-box h3[data-count]");
    if (counters.length) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.getAttribute("data-count"), 10);
                const suffix = el.getAttribute("data-suffix") || "";
                let current = 0;
                const step = Math.max(target / 60, 1);
                const tick = () => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target + suffix;
                    } else {
                        el.textContent = Math.floor(current) + suffix;
                        requestAnimationFrame(tick);
                    }
                };
                tick();
                counterObserver.unobserve(el);
            });
        }, { threshold: 0.4 });
        counters.forEach(c => counterObserver.observe(c));
    }

    // ==========================================================================
    // 2e. FAQ ACCORDION (faq.html)
    // ==========================================================================
    document.querySelectorAll(".faq-item").forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        if (!question || !answer) return;
        question.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");
            document.querySelectorAll(".faq-item.active").forEach(i => {
                i.classList.remove("active");
                i.querySelector(".faq-answer").style.maxHeight = null;
            });
            if (!isOpen) {
                item.classList.add("active");
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // ==========================================================================
    // 2f. GALLERY LIGHTBOX (gallery.html)
    // ==========================================================================
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxClose = document.getElementById("lightboxClose");

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const imgSrc = item.querySelector("img").src;
            if (lightbox && lightboxImg) {
                lightboxImg.src = imgSrc;
                lightbox.classList.add("active");
            }
        });
    });
    if (lightboxClose) lightboxClose.addEventListener("click", () => lightbox.classList.remove("active"));
    if (lightbox) lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("active"); });

    // ==========================================================================
    // 2g. VIDEO FILTER TABS (videos.html) & COMPANY FILTER TABS (companies.html)
    // ==========================================================================
    function setupFilterTabs(tabSelector, cardSelector, attr) {
        const tabs = document.querySelectorAll(tabSelector);
        if (!tabs.length) return;
        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                tabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");
                const filter = tab.getAttribute("data-filter");
                document.querySelectorAll(cardSelector).forEach(card => {
                    const match = filter === "all" || card.getAttribute(attr) === filter;
                    card.classList.toggle("hidden-card", !match);
                });
            });
        });
    }
    setupFilterTabs(".video-filter-tabs button", ".video-card", "data-category");
    setupFilterTabs(".companies-tabs button", ".company-card", "data-category");

    // ==========================================================================
    // 3. SERVICES SECTION: MOBILE ACCORDION ACCESSIBILITY
    // ==========================================================================
    const serviceCards = document.querySelectorAll(".service-card");
    
    serviceCards.forEach(card => {
        card.addEventListener("click", () => {
            // Checks if this specific card is already expanded
            const isOpen = card.classList.contains("active-card");
            
            // Loop closes all other open cards first (Drawer Accordion behavior)
            serviceCards.forEach(c => {
                c.classList.remove("active-card");
                const content = c.querySelector(".service-content");
                if (content) {
                    content.style.maxHeight = null;
                }
            });

            // If the card wasn't open, open it and calculate height dynamically
            if (!isOpen) {
                card.classList.add("active-card");
                const content = card.querySelector(".service-content");
                if (content) {
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            }
        });
    });

    // ==========================================================================
    // 4. FOOTER CONTACT FORM ("Let's Plan Your Visa"): SENDS ENQUIRY TO WHATSAPP
    // ==========================================================================
    // Change this to your real WhatsApp business number (country code, no + or spaces)
    const WHATSAPP_NUMBER = "1234567890";

    const footerContactForm = document.getElementById("footerContactForm");

    if (footerContactForm) {
        footerContactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = footerContactForm.elements.name.value.trim();
            const phone = footerContactForm.elements.phone.value.trim();
            const service = footerContactForm.elements.service.value;

            if (!name || !phone || !service) {
                alert("⚠️ Please fill out all required fields.");
                return;
            }

            // Build a pre-filled WhatsApp message so the enquiry lands directly
            // in your business chat. Swap this for an EmailJS/API call later if
            // you'd rather receive enquiries by email or in a database.
            const message =
                `Hi Visa Wings, I'd like to plan my visa.%0A` +
                `Name: ${name}%0A` +
                `Phone: ${phone}%0A` +
                `Service: ${service}`;

            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
            footerContactForm.reset();
        });
    }

    // ==========================================================================
    // 5. HERO BACKGROUND VIDEO: SAFETY FALLBACK
    // ==========================================================================
    // Some mobile browsers block autoplay even when muted until a user
    // interacts with the page. This retries playback on first touch/click.
    const heroVideo = document.querySelector(".hero-video");
    if (heroVideo) {
        heroVideo.play().catch(() => {
            const resumePlay = () => {
                heroVideo.play();
                document.removeEventListener("click", resumePlay);
                document.removeEventListener("touchstart", resumePlay);
            };
            document.addEventListener("click", resumePlay);
            document.addEventListener("touchstart", resumePlay);
        });
    }

    // ==========================================================================
    // 6. OUR WORK / CLIENT VIDEO REVIEWS: MODAL PLAYER
    // ==========================================================================
    const videoCards = document.querySelectorAll(".video-card");
    const videoModal = document.getElementById("videoModal");
    const videoModalClose = document.getElementById("videoModalClose");
    const videoPlayerWrapper = document.getElementById("videoPlayerWrapper");

    // Decide whether a URL should be embedded as a native <video> (direct
    // .mp4/.webm files) or as an <iframe> (YouTube/Vimeo embed links).
    function buildPlayerElement(src) {
        const isDirectFile = /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);

        if (isDirectFile) {
            const video = document.createElement("video");
            video.src = src;
            video.controls = true;
            video.autoplay = true;   // Plays WITH audio since this only
            video.playsInline = true; // runs after a real user click.
            return video;
        }

        const iframe = document.createElement("iframe");
        iframe.src = src;
        iframe.setAttribute("allow", "autoplay; encrypted-media; fullscreen");
        iframe.setAttribute("allowfullscreen", "true");
        return iframe;
    }

    function openVideoModal(src) {
        if (!videoPlayerWrapper) return;
        videoPlayerWrapper.innerHTML = "";
        videoPlayerWrapper.appendChild(buildPlayerElement(src));
        videoModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeVideoModal() {
        videoModal.classList.remove("active");
        videoPlayerWrapper.innerHTML = ""; // Removing the element stops playback/audio
        document.body.style.overflow = "";
    }

    videoCards.forEach(card => {
        card.addEventListener("click", () => {
            const src = card.getAttribute("data-video");
            if (src) openVideoModal(src);
        });
    });

    if (videoModalClose) videoModalClose.addEventListener("click", closeVideoModal);
    if (videoModal) {
        videoModal.querySelector(".video-modal-overlay").addEventListener("click", closeVideoModal);
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeVideoModal();
    });
});