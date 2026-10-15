/**
 * app.js - اسکریپت‌های مشترک کل پروژه
 * پردیس رزرو - Pardis Reserve
 */

(function() {
    'use strict';

    // === DOM Elements ===
    const header = document.getElementById('siteHeader');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navbarCollapse = document.getElementById('mainNavbar');
    const notificationBell = document.getElementById('notificationBell');
    const notificationDropdown = document.getElementById('notificationDropdown');
    const backToTop = document.getElementById('backToTop');

    // === هدر اسکرول شده ===
    function handleScroll() {
        if (window.scrollY > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
        
        // دکمه بازگشت به بالا
        if (window.scrollY > 500) {
            backToTop?.classList.add('visible');
        } else {
            backToTop?.classList.remove('visible');
        }
    }

    // === منوی همبرگری ===
function initHamburgerMenu() {
    if (!hamburgerBtn || !navbarCollapse) return;

    hamburgerBtn.addEventListener('click', function() {
        const isActive = this.classList.contains('active');

        if (isActive) {
            this.classList.remove('active');
            navbarCollapse.classList.remove('active');
            this.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        } else {
            this.classList.add('active');
            navbarCollapse.classList.add('active');
            this.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }
    });

    // بستن منو با کلیک روی لینک‌ها و دکمه‌ها داخل navbar-collapse
    navbarCollapse.querySelectorAll('.nav-link, .btn-nav-cta').forEach(item => {
        item.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navbarCollapse.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // بستن منو با کلیک خارج
    document.addEventListener('click', function(e) {
        if (!navbarCollapse.classList.contains('active')) return;
        if (!navbarCollapse.contains(e.target) && !hamburgerBtn.contains(e.target)) {
            hamburgerBtn.classList.remove('active');
            navbarCollapse.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

    // === اعلان‌ها ===
    function initNotifications() {
        if (!notificationBell || !notificationDropdown) return;
        
        notificationBell.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationDropdown.classList.toggle('active');
        });
        
        document.addEventListener('click', function(e) {
            if (!notificationDropdown.classList.contains('active')) return;
            if (!notificationDropdown.contains(e.target) && !notificationBell.contains(e.target)) {
                notificationDropdown.classList.remove('active');
            }
        });
    }

    // === فعال‌سازی لینک جاری ===
    function setActiveNavLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-link').forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPath || (currentPath === '' && href === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // === Lazy Loading تصاویر ===
    function initLazyLoading() {
        // تصاویر با کلاس lazy-image
        const lazyImages = document.querySelectorAll('.lazy-image');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        const src = img.getAttribute('data-src');
                        if (src) {
                            img.src = src;
                            img.onload = () => img.classList.add('loaded');
                            img.removeAttribute('data-src');
                        }
                        imageObserver.unobserve(img);
                    }
                });
            }, { rootMargin: '100px' });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback
            lazyImages.forEach(img => {
                const src = img.getAttribute('data-src');
                if (src) {
                    img.src = src;
                    img.classList.add('loaded');
                }
            });
        }
        
        // پس‌زمینه‌های lazy
        const lazyBackgrounds = document.querySelectorAll('.lazy-bg');
        
        if ('IntersectionObserver' in window) {
            const bgObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const bg = entry.target;
                        const bgUrl = bg.getAttribute('data-bg');
                        if (bgUrl) {
                            bg.style.backgroundImage = `url(${bgUrl})`;
                            bg.onload = () => bg.classList.add('loaded');
                            // تاخیر برای اطمینان از لود
                            setTimeout(() => bg.classList.add('loaded'), 100);
                            bg.removeAttribute('data-bg');
                        }
                        bgObserver.unobserve(bg);
                    }
                });
            }, { rootMargin: '100px' });
            
            lazyBackgrounds.forEach(bg => bgObserver.observe(bg));
        } else {
            lazyBackgrounds.forEach(bg => {
                const bgUrl = bg.getAttribute('data-bg');
                if (bgUrl) {
                    bg.style.backgroundImage = `url(${bgUrl})`;
                    bg.classList.add('loaded');
                }
            });
        }
    }

    // === انیمیشن‌های اسکرول (AOS ساده) ===
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('[data-aos]');
        
        if ('IntersectionObserver' in window) {
            const animObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const animation = el.getAttribute('data-aos');
                        const delay = el.getAttribute('data-aos-delay') || 0;
                        
                        setTimeout(() => {
                            switch(animation) {
                                case 'fade-up':
                                    el.classList.add('animate-fadeInUp');
                                    break;
                                case 'fade-left':
                                    el.classList.add('animate-slideInLeft');
                                    break;
                                case 'fade-right':
                                    el.classList.add('animate-slideInRight');
                                    break;
                                default:
                                    el.classList.add('animate-fadeInUp');
                            }
                        }, delay);
                        
                        animObserver.unobserve(el);
                    }
                });
            }, { threshold: 0.1, rootMargin: '50px' });
            
            animatedElements.forEach(el => animObserver.observe(el));
        } else {
            // Fallback: همه را نمایش بده
            animatedElements.forEach(el => el.classList.add('animate-fadeInUp'));
        }
    }

    // === دکمه بازگشت به بالا ===
    function initBackToTop() {
        if (!backToTop) return;
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // === شمارنده اعداد ===
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        
        if ('IntersectionObserver' in window) {
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counter = entry.target;
                        const target = parseInt(counter.getAttribute('data-count'));
                        const duration = 2000;
                        const step = target / (duration / 16);
                        let current = 0;
                        
                        const updateCounter = () => {
                            current += step;
                            if (current < target) {
                                counter.textContent = Math.floor(current);
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.textContent = target;
                            }
                        };
                        
                        updateCounter();
                        counterObserver.unobserve(counter);
                    }
                });
            }, { threshold: 0.5 });
            
            counters.forEach(counter => counterObserver.observe(counter));
        }
    }

    // === Init ===
    function init() {
        setActiveNavLink();
        initHamburgerMenu();
        initNotifications();
        initLazyLoading();
        initScrollAnimations();
        initBackToTop();
        animateCounters();
        
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // بررسی اولیه
    }

    // === اجرا بعد از لود کامل ===
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();