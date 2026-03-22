/* ===================================
   BRIYVA - Interactive JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ===== Navbar Scroll Effect =====
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ===== Scroll-Triggered Animations =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in-up class to elements we want to animate
    const animateElements = document.querySelectorAll(
        '.product-card, .category-card, .blog-card, .badge-item, .sale-banner, ' +
        '.section-heading, .collection-cta-content, .footer-col'
    );

    animateElements.forEach((el, index) => {
        el.classList.add('fade-in-up');
        el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        observer.observe(el);
    });

    // ===== Product Card Hover Sound Effect (Visual feedback) =====
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.zIndex = '2';
        });
        card.addEventListener('mouseleave', () => {
            card.style.zIndex = '1';
        });
    });

    // ===== Smooth Parallax for Hero =====
    const hero = document.querySelector('.hero-bg img');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero');
            const heroHeight = heroSection.offsetHeight;

            if (scrolled < heroHeight) {
                const parallaxValue = scrolled * 0.3;
                hero.style.transform = `translateY(${parallaxValue}px) scale(1.1)`;
            }
        });

        // Initial scale for parallax
        hero.style.transform = 'scale(1.1)';
        hero.style.transition = 'transform 0.1s linear';
    }

    // ===== Marquee Pause on Hover =====
    const marqueeTrack = document.querySelector('.marquee-track');
    const marqueeSection = document.querySelector('.marquee-section');

    if (marqueeSection && marqueeTrack) {
        marqueeSection.addEventListener('mouseenter', () => {
            marqueeTrack.style.animationPlayState = 'paused';
        });
        marqueeSection.addEventListener('mouseleave', () => {
            marqueeTrack.style.animationPlayState = 'running';
        });
    }

    // ===== Newsletter Form =====
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('newsletter-input');
            if (input.value.trim()) {
                // Show success feedback
                const btn = document.getElementById('newsletter-submit');
                btn.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                `;
                btn.style.color = '#4CAF50';
                input.value = '';
                input.placeholder = 'Subscribed!';

                setTimeout(() => {
                    btn.innerHTML = `
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    `;
                    btn.style.color = '';
                    input.placeholder = 'Your email';
                }, 3000);
            }
        });
    }

    // ===== Mobile Menu Toggle =====
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }

    // ===== Image Lazy Loading with smooth fade =====
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';

        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
        }
    });

    // ===== Announcement Bar Close (optional) =====
    const announcementBar = document.getElementById('announcement-bar');
    if (announcementBar) {
        // Auto-minimize after 8 seconds
        // Commented out - keeping visible as in original
        // setTimeout(() => {
        //     announcementBar.style.height = '0';
        //     announcementBar.style.padding = '0';
        //     announcementBar.style.overflow = 'hidden';
        // }, 8000);
    }

    // ===== Counter Animation for Prices =====
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = (progress * (end - start) + start).toFixed(2);
            element.textContent = `$ ${value} USD`;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    // ===== Instagram Grid Hover Effect =====
    const instagramItems = document.querySelectorAll('.instagram-item');
    instagramItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            instagramItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.style.opacity = '0.6';
                }
            });
        });
        item.addEventListener('mouseleave', () => {
            instagramItems.forEach(otherItem => {
                otherItem.style.opacity = '1';
            });
        });
    });

    // ===== Smooth scroll for anchor links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ===== Collection Filtering =====
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productItems = document.querySelectorAll('.product-item');

    if (filterButtons.length > 0 && productItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                productItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1) translateY(0)';
                        }, 10);
                    } else {
                        item.classList.add('hidden');
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.95) translateY(20px)';
                    }
                });
            });
        });
    }

    console.log('Briyva website loaded successfully ✨');
});

