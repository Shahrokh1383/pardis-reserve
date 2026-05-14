/**
 * about.js - اسکریپت‌های صفحه درباره ما
 * پردیس رزرو - Pardis Reserve
 */

(function() {
    'use strict';

    // === داده‌های تیم ===
    const teamMembers = [
        {
            name: 'دکتر امیر حسینی',
            role: 'مدیرعامل و بنیان‌گذار',
            image: 'https://i.pravatar.cc/300?img=68',
            socials: { linkedin: '#', twitter: '#' }
        },
        {
            name: 'سارا محمدی',
            role: 'مدیر عملیات',
            image: 'https://i.pravatar.cc/300?img=47',
            socials: { linkedin: '#', twitter: '#' }
        },
        {
            name: 'علی رضایی',
            role: 'مدیر بازاریابی',
            image: 'https://i.pravatar.cc/300?img=12',
            socials: { linkedin: '#', twitter: '#' }
        },
        {
            name: 'مریم کریمی',
            role: 'مدیر منابع انسانی',
            image: 'https://i.pravatar.cc/300?img=26',
            socials: { linkedin: '#', twitter: '#' }
        },
        {
            name: 'رضا احمدی',
            role: 'سرآشپز ارشد',
            image: 'https://i.pravatar.cc/300?img=53',
            socials: { linkedin: '#', twitter: '#' }
        },
        {
            name: 'نرگس امینی',
            role: 'مدیر اسپا و سلامتی',
            image: 'https://i.pravatar.cc/300?img=44',
            socials: { linkedin: '#', twitter: '#' }
        }
    ];

    // === ساخت کارت‌های تیم ===
    function renderTeam() {
        const container = document.getElementById('teamGrid');
        if (!container) return;

        let html = '';
        teamMembers.forEach(member => {
            html += `
                <div class="col-md-6 col-lg-4 col-xl-2" data-aos="fade-up">
                    <div class="team-member">
                        <div class="team-avatar-wrapper">
                            <img class="lazy-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" data-src="${member.image}" alt="${member.name}">
                            <div class="team-social-links">
                                <a href="${member.socials.linkedin}" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>
                                <a href="${member.socials.twitter}" aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>
                            </div>
                        </div>
                        <div class="team-info">
                            <h5>${member.name}</h5>
                            <span>${member.role}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    // === مقداردهی اولیه ===
    function init() {
        renderTeam();

        // راه‌اندازی مجدد lazy loading و AOS
        if (window.app && typeof window.app.initLazyLoading === 'function') {
            window.app.initLazyLoading();
        } else {
            document.querySelectorAll('.lazy-image').forEach(img => {
                const src = img.getAttribute('data-src');
                if (src) { img.src = src; img.classList.add('loaded'); }
            });
        }
        if (window.app && typeof window.app.initScrollAnimations === 'function') {
            window.app.initScrollAnimations();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();