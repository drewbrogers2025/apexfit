/**
 * APEXFIT Product Page - Interactive JavaScript
 * Modern E-commerce Functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initProductGallery();
    initVariantSelectors();
    initAddToCart();
    initAccordion();
    initCartDrawer();
    initProductsCarousel();
    initStickyHeader();
});

/**
 * Product Gallery Module
 * Handles image carousel, thumbnails, and navigation
 */
function initProductGallery() {
    const gallery = {
        items: document.querySelectorAll('.gallery-item'),
        dots: document.querySelectorAll('.gallery-dots .dot'),
        prevBtn: document.querySelector('.gallery-prev'),
        nextBtn: document.querySelector('.gallery-next'),
        currentIndex: 0,
        totalItems: 0,
        autoPlayInterval: null,
        isAutoPlaying: true
    };

    gallery.totalItems = gallery.items.length;

    // Go to specific slide
    function goToSlide(index) {
        // Remove active class from all items and dots
        gallery.items.forEach(item => item.classList.remove('active'));
        gallery.dots.forEach(dot => dot.classList.remove('active'));

        // Update index
        gallery.currentIndex = (index + gallery.totalItems) % gallery.totalItems;

        // Add active class to current items
        gallery.items[gallery.currentIndex].classList.add('active');
        gallery.dots[gallery.currentIndex].classList.add('active');
    }

    // Next slide
    function nextSlide() {
        goToSlide(gallery.currentIndex + 1);
    }

    // Previous slide
    function prevSlide() {
        goToSlide(gallery.currentIndex - 1);
    }

    // Start autoplay
    function startAutoPlay() {
        if (gallery.isAutoPlaying) {
            gallery.autoPlayInterval = setInterval(nextSlide, 5000);
        }
    }

    // Stop autoplay
    function stopAutoPlay() {
        clearInterval(gallery.autoPlayInterval);
    }

    // Event listeners
    if (gallery.prevBtn) {
        gallery.prevBtn.addEventListener('click', () => {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        });
    }

    if (gallery.nextBtn) {
        gallery.nextBtn.addEventListener('click', () => {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        });
    }

    gallery.dots.forEach(dot => {
        dot.addEventListener('click', () => {
            stopAutoPlay();
            const index = parseInt(dot.dataset.index);
            goToSlide(index);
            startAutoPlay();
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
        } else if (e.key === 'ArrowRight') {
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
        }
    });

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    const galleryElement = document.querySelector('.gallery-main');
    if (galleryElement) {
        galleryElement.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        galleryElement.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            stopAutoPlay();
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            startAutoPlay();
        }
    }

    // Start autoplay
    startAutoPlay();

    // Pause on hover (desktop only)
    if (window.matchMedia('(min-width: 1024px)').matches) {
        const galleryContainer = document.querySelector('.product-gallery');
        if (galleryContainer) {
            galleryContainer.addEventListener('mouseenter', stopAutoPlay);
            galleryContainer.addEventListener('mouseleave', startAutoPlay);
        }
    }
}

/**
 * Variant Selectors Module
 * Handles color and size selection with visual feedback
 */
function initVariantSelectors() {
    // Color selectors
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const colorLabel = document.querySelector('.variant-group:first-child .selected-value');

    const colorNames = {
        'midnight-black': 'Midnight Black',
        'slate-gray': 'Slate Gray',
        'ocean-blue': 'Ocean Blue',
        'forest-green': 'Forest Green'
    };

    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            // Remove active class from all swatches
            colorSwatches.forEach(s => s.classList.remove('active'));
            // Add active class to clicked swatch
            swatch.classList.add('active');
            // Update label
            if (colorLabel) {
                colorLabel.textContent = colorNames[swatch.dataset.color];
            }
            // Trigger color change event
            triggerVariantChange('color', swatch.dataset.color);
        });
    });

    // Size selectors
    const sizeButtons = document.querySelectorAll('.size-btn');
    const sizeLabel = document.querySelector('.variant-group:nth-child(3) .selected-value');

    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('out-of-stock')) return;

            // Remove active class from all buttons
            sizeButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Update label
            if (sizeLabel) {
                sizeLabel.textContent = btn.dataset.size;
            }
            // Trigger size change event
            triggerVariantChange('size', btn.dataset.size);
        });
    });

    // Size guide link
    const sizeGuideLink = document.querySelector('.size-guide-link');
    if (sizeGuideLink) {
        sizeGuideLink.addEventListener('click', (e) => {
            e.preventDefault();
            // Open size guide modal or scroll to size chart
            showSizeGuide();
        });
    }

    function triggerVariantChange(type, value) {
        // Dispatch custom event for other modules
        const event = new CustomEvent('variantChange', {
            detail: { type, value }
        });
        document.dispatchEvent(event);

        // Here you would typically update the product images
        // based on the selected color
        if (type === 'color') {
            updateGalleryForColor(value);
        }
    }

    function updateGalleryForColor(color) {
        // In a real implementation, this would swap the gallery images
        // to show the selected color variant
        console.log(`Gallery updated for color: ${color}`);
    }

    function showSizeGuide() {
        // Create modal or scroll to size chart
        const modal = document.createElement('div');
        modal.className = 'size-guide-modal';
        modal.innerHTML = `
            <div class="size-guide-overlay"></div>
            <div class="size-guide-content">
                <button class="close-guide">&times;</button>
                <h2>Size Guide</h2>
                <table class="size-table">
                    <thead>
                        <tr>
                            <th>Size</th>
                            <th>Chest (in)</th>
                            <th>Waist (in)</th>
                            <th>Hips (in)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>XS</td><td>34-36</td><td>28-30</td><td>34-36</td></tr>
                        <tr><td>S</td><td>36-38</td><td>30-32</td><td>36-38</td></tr>
                        <tr><td>M</td><td>38-40</td><td>32-34</td><td>38-40</td></tr>
                        <tr><td>L</td><td>40-42</td><td>34-36</td><td>40-42</td></tr>
                        <tr><td>XL</td><td>42-44</td><td>36-38</td><td>42-44</td></tr>
                        <tr><td>XXL</td><td>44-46</td><td>38-40</td><td>44-46</td></tr>
                    </tbody>
                </table>
            </div>
        `;
        document.body.appendChild(modal);

        // Add modal styles dynamically
        const style = document.createElement('style');
        style.textContent = `
            .size-guide-modal { position: fixed; inset: 0; z-index: 3000; display: flex; align-items: center; justify-content: center; }
            .size-guide-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); }
            .size-guide-content { position: relative; background: white; padding: 2rem; max-width: 600px; width: 90%; max-height: 80vh; overflow-y: auto; border-radius: 4px; }
            .close-guide { position: absolute; top: 1rem; right: 1rem; font-size: 24px; background: none; border: none; cursor: pointer; }
            .size-guide-content h2 { font-family: 'Oswald', sans-serif; text-transform: uppercase; margin-bottom: 1.5rem; }
            .size-table { width: 100%; border-collapse: collapse; }
            .size-table th, .size-table td { padding: 0.75rem; text-align: left; border-bottom: 1px solid #e0e0e0; }
            .size-table th { font-weight: 700; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; }
        `;
        document.head.appendChild(style);

        // Close modal handlers
        modal.querySelector('.close-guide').addEventListener('click', () => modal.remove());
        modal.querySelector('.size-guide-overlay').addEventListener('click', () => modal.remove());
        document.addEventListener('keydown', function closeOnEscape(e) {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', closeOnEscape);
            }
        });
    }
}

/**
 * Add to Cart Module
 * Handles cart addition with loading states and feedback
 */
function initAddToCart() {
    const addToCartBtn = document.querySelector('.add-to-cart-btn');

    if (!addToCartBtn) return;

    const selectedColor = document.querySelector('.color-swatch.active');
    const selectedSize = document.querySelector('.size-btn.active');

    addToCartBtn.addEventListener('click', async () => {
        // Validate selection
        if (!selectedColor) {
            showNotification('Please select a color', 'warning');
            return;
        }

        if (!selectedSize) {
            showNotification('Please select a size', 'warning');
            return;
        }

        if (selectedSize.classList.contains('out-of-stock')) {
            showNotification('This size is out of stock', 'error');
            return;
        }

        // Get product details
        const productData = {
            title: 'APEX VENTURE TEE',
            color: document.querySelector('.variant-group:first-child .selected-value').textContent,
            size: document.querySelector('.variant-group:nth-child(3) .selected-value').textContent,
            price: 45.00,
            quantity: 1
        };

        // Start loading state
        addToCartBtn.classList.add('loading');
        addToCartBtn.disabled = true;

        // Simulate API call
        await simulateAddToCart(productData);

        // Success state
        addToCartBtn.classList.remove('loading');
        addToCartBtn.classList.add('success');
        addToCartBtn.querySelector('.btn-text').textContent = 'ADDED TO CART';

        // Update cart count
        updateCartCount(1);

        // Open cart drawer
        openCartDrawer();

        // Reset button after delay
        setTimeout(() => {
            addToCartBtn.classList.remove('success');
            addToCartBtn.querySelector('.btn-text').textContent = 'ADD TO CART';
            addToCartBtn.disabled = false;
        }, 2000);

        // Show notification
        showNotification(`${productData.title} added to cart`, 'success');
    });

    // Listen for variant changes
    document.addEventListener('variantChange', (e) => {
        console.log('Variant changed:', e.detail);
    });

    async function simulateAddToCart(data) {
        return new Promise(resolve => setTimeout(resolve, 1000));
    }

    function updateCartCount(increment) {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            let currentCount = parseInt(cartCount.textContent) || 0;
            currentCount += increment;
            cartCount.textContent = currentCount;
            cartCount.classList.add('active');
        }
    }
}

/**
 * Notification System
 * Shows toast notifications with different types
 */
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .notification { position: fixed; bottom: 2rem; right: 2rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 1.5rem; background: #212121; color: white; border-radius: 4px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 4000; animation: slideInRight 0.3s ease; max-width: 400px; }
        .notification-success { background: #2e7d32; }
        .notification-warning { background: #ed6c02; }
        .notification-error { background: #d32f2f; }
        .notification-message { font-size: 14px; font-weight: 500; }
        .notification-close { background: none; border: none; color: white; font-size: 20px; cursor: pointer; opacity: 0.7; transition: opacity 0.2s; }
        .notification-close:hover { opacity: 1; }
        @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideOutRight { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);

    // Close button handler
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto remove after delay
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
}

/**
 * Accordion Module
 * Handles expandable product detail sections
 */
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            const content = header.nextElementSibling;

            // Close all other accordions (optional - remove this block for multiple open)
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.setAttribute('aria-expanded', 'false');
                    otherHeader.nextElementSibling.classList.remove('open');
                }
            });

            // Toggle current accordion
            header.setAttribute('aria-expanded', !isExpanded);
            content.classList.toggle('open', !isExpanded);
        });
    });
}

/**
 * Cart Drawer Module
 * Handles cart sidebar functionality
 */
function initCartDrawer() {
    const cartDrawer = document.querySelector('.cart-drawer');
    const cartOverlay = document.querySelector('.cart-overlay');
    const cartToggle = document.querySelector('.cart-toggle');
    const cartClose = document.querySelector('.cart-close');
    const continueShopping = document.querySelector('.continue-shopping');

    function openCartDrawer() {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCartDrawer() {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (cartToggle) {
        cartToggle.addEventListener('click', () => {
            // For demo purposes, open empty cart
            openCartDrawer();
        });
    }

    if (cartClose) {
        cartClose.addEventListener('click', closeCartDrawer);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartDrawer);
    }

    if (continueShopping) {
        continueShopping.addEventListener('click', (e) => {
            e.preventDefault();
            closeCartDrawer();
        });
    }

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && cartDrawer.classList.contains('active')) {
            closeCartDrawer();
        }
    });
}

/**
 * Products Carousel Module
 * Handles the "You Might Also Like" product carousel
 */
function initProductsCarousel() {
    const track = document.querySelector('.products-track');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');

    if (!track || !prevBtn || !nextBtn) return;

    const scrollAmount = 280; // Card width + gap
    let isScrolling = false;

    function scrollCarousel(direction) {
        if (isScrolling) return;
        isScrolling = true;

        const currentScroll = track.scrollLeft;
        const targetScroll = currentScroll + (direction * scrollAmount);

        track.scrollTo({
            left: targetScroll,
            behavior: 'smooth'
        });

        setTimeout(() => {
            isScrolling = false;
        }, 500);
    }

    prevBtn.addEventListener('click', () => scrollCarousel(-1));
    nextBtn.addEventListener('click', () => scrollCarousel(1));

    // Touch/swipe support
    let touchStartX = 0;
    let scrollStartX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        scrollStartX = track.scrollLeft;
    }, { passive: true });

    track.addEventListener('touchmove', (e) => {
        if (Math.abs(e.touches[0].clientX - touchStartX) > 10) {
            e.preventDefault();
        }
    }, { passive: false });

    track.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
            track.scrollTo({
                left: scrollStartX + (diff > 0 ? scrollAmount : -scrollAmount),
                behavior: 'smooth'
            });
        }
    }, { passive: true });

    // Update button visibility based on scroll position
    function updateButtonVisibility() {
        const maxScroll = track.scrollWidth - track.clientWidth;
        prevBtn.style.opacity = track.scrollLeft > 10 ? '1' : '0.5';
        nextBtn.style.opacity = track.scrollLeft < maxScroll - 10 ? '1' : '0.5';
    }

    track.addEventListener('scroll', updateButtonVisibility);
    updateButtonVisibility();

    // Mouse wheel horizontal scroll
    track.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            e.preventDefault();
            track.scrollLeft += e.deltaY;
        }
    }, { passive: false });
}

/**
 * Sticky Header Module
 * Adds scroll effects to the header
 */
function initStickyHeader() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    function handleScroll() {
        const currentScroll = window.pageYOffset;

        // Add shadow on scroll
        if (currentScroll > 10) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.08)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * Newsletter Form Handler
 */
(function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const button = form.querySelector('button');
        const email = input.value.trim();

        if (email && isValidEmail(email)) {
            button.textContent = 'SUBSCRIBED!';
            button.style.backgroundColor = '#2e7d32';
            input.value = '';

            setTimeout(() => {
                button.textContent = 'SUBSCRIBE';
                button.style.backgroundColor = '';
            }, 3000);
        } else {
            showNotification('Please enter a valid email address', 'warning');
        }
    });

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
})();

/**
 * Lazy Loading for Images
 */
(function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
})();

/**
 * Price Animation on Load
 */
(function animatePrice() {
    const priceElement = document.querySelector('.price-current');
    if (!priceElement) return;

    // Add animation class
    priceElement.style.animation = 'fadeInUp 0.5s ease forwards';
})();

/**
 * Social Links Hover Effect
 */
(function initSocialEffects() {
    const socialLinks = document.querySelectorAll('.social-links a');

    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-3px)';
        });

        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0)';
        });
    });
})();

/**
 * Product Card Hover Effect Enhancement
 */
(function initProductCardEffects() {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = 'none';
        });
    });
})();

/**
 * Size Guide Modal Enhancement
 */
(function initSizeGuideModal() {
    // Add smooth transition for size guide
    const style = document.createElement('style');
    style.textContent = `
        .size-guide-modal { transition: opacity 0.3s ease; }
        .size-guide-overlay { transition: opacity 0.3s ease; }
        .size-guide-content { transition: transform 0.3s ease; }
        .size-guide-modal:not(.active) { opacity: 0; pointer-events: none; }
        .size-guide-modal:not(.active) .size-guide-overlay { opacity: 0; }
        .size-guide-modal:not(.active) .size-guide-content { transform: translateY(20px); }
    `;
    document.head.appendChild(style);
})();

/**
 * Console Welcome Message
 */
console.log('%c APEXFIT ', 'background: #000; color: #fff; font-size: 24px; font-weight: bold;');
console.log('%c Premium E-commerce Experience ', 'color: #666; font-size: 12px;');
