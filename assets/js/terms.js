/**
 * terms.js - اسکریپت‌های صفحه قوانین
 * پردیس رزرو - Pardis Reserve
 */

(function() {
    'use strict';

    // اسکرول فعال‌سازی لینک‌های فهرست با IntersectionObserver
    function initTocScrollSpy() {
        const tocLinks = document.querySelectorAll('.terms-toc a');
        const sections = document.querySelectorAll('.terms-block[id]');
        
        if (!tocLinks.length || !sections.length) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    tocLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        });

        sections.forEach(section => observer.observe(section));
    }

    // اسکرول نرم برای کلیک روی لینک‌های فهرست
    function initTocSmoothScroll() {
        document.querySelectorAll('.terms-toc a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 110;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    function init() {
        initTocScrollSpy();
        initTocSmoothScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();