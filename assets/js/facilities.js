/**
 * facilities.js - اسکریپت‌های صفحه امکانات
 * پردیس رزرو - Pardis Reserve
 */

(function() {
    'use strict';

    // === داده‌های امکانات ===
    const facilitiesData = [
        {
            icon: 'fa-solid fa-person-swimming',
            title: 'استخر روباز و سرپوشیده',
            desc: 'سه استخر مجهز با چشم‌انداز کوهستان و آب گرم و سرد'
        },
        {
            icon: 'fa-solid fa-spa',
            title: 'مرکز اسپا و سلامتی',
            desc: 'ماساژ تخصصی، جکوزی، سونای خشک و بخار با روغن‌های طبیعی'
        },
        {
            icon: 'fa-solid fa-dumbbell',
            title: 'سالن ورزشی ۲۴ ساعته',
            desc: 'دستگاه‌های مدرن و مربیان حرفه‌ای، همیشه در دسترس'
        },
        {
            icon: 'fa-solid fa-utensils',
            title: 'رستوران‌های بین‌المللی',
            desc: 'منوی متنوع ایرانی، ایتالیایی، ژاپنی و فرنگی با سرآشپزهای برجسته'
        },
        {
            icon: 'fa-solid fa-mug-saucer',
            title: 'کافه لابی شبانه‌روزی',
            desc: 'انواع نوشیدنی‌های گرم و سرد، کیک و دسرهای تازه'
        },
        {
            icon: 'fa-solid fa-square-parking',
            title: 'پارکینگ اختصاصی',
            desc: '۲۰۰ جای پارک امن و رایگان برای میهمانان محترم'
        },
        {
            icon: 'fa-solid fa-wifi',
            title: 'اینترنت فیبر نوری',
            desc: 'وای‌فای پرسرعت رایگان در تمامی فضاهای هتل'
        },
        {
            icon: 'fa-solid fa-tv',
            title: 'تلویزیون‌های هوشمند',
            desc: 'تماشای شبکه‌های بین‌المللی و اتصال به سرویس‌های استریم'
        },
        {
            icon: 'fa-solid fa-snowflake',
            title: 'تهویه مطبوع پیشرفته',
            desc: 'سیستم سرمایش و گرمایش جداگانه در هر اتاق'
        },
        {
            icon: 'fa-solid fa-bell-concierge',
            title: 'خدمات ۲۴ ساعته اتاق',
            desc: 'سفارش غذا و نوشیدنی به اتاق در هر ساعت'
        },
        {
            icon: 'fa-solid fa-child',
            title: 'فضای بازی کودکان',
            desc: 'اتاق بازی امن و مربیان متخصص برای سرگرمی کودکان'
        },
        {
            icon: 'fa-solid fa-wheelchair',
            title: 'دسترس‌پذیری کامل',
            desc: 'رمپ، آسانسور و سرویس‌های بهداشتی مناسب افراد کم‌توان'
        }
    ];

    // === داده‌های گالری ===
    const galleryImages = [
        {
            src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070&auto=format&fit=crop',
            title: 'لابی اصلی',
            desc: 'طراحی مدرن و چشمگیر'
        },
        {
            src: 'https://images.unsplash.com/photo-1561501878-7e0c6e6b4d5a?q=80&w=1974&auto=format&fit=crop',
            title: 'استخر روباز',
            desc: 'چشم‌انداز کوه'
        },
        {
            src: 'https://images.unsplash.com/photo-1540496905037-e3d6e0e2f2b2?q=80&w=2070&auto=format&fit=crop',
            title: 'سالن ورزشی',
            desc: 'تجهیزات پیشرفته'
        },
        {
            src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop',
            title: 'رستوران اصلی',
            desc: 'فضای دلنشین'
        },
        {
            src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop',
            title: 'کافه لابی',
            desc: 'نوشیدنی‌های تخصصی'
        },
        {
            src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
            title: 'سوئیت رویال',
            desc: 'نهایت لوکس بودن'
        },
        {
            src: 'https://images.unsplash.com/photo-1566669437685-7041a01db1d1?q=80&w=2070&auto=format&fit=crop',
            title: 'اتاق دلوکس',
            desc: 'طراحی آرامش‌بخش'
        },
        {
            src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1925&auto=format&fit=crop',
            title: 'اسپا',
            desc: 'آرامش مطلق'
        }
    ];

    // === ساخت کارت‌های امکانات ===
    function renderFacilities() {
        const container = document.getElementById('facilitiesGridContainer');
        if (!container) return;

        let html = '';
        facilitiesData.forEach((facility, index) => {
            // تخصیص ستون‌های Bootstrap: col-md-6 col-lg-4 col-xl-3
            html += `
                <div class="col-md-6 col-lg-4 col-xl-3" data-aos="fade-up" data-aos-delay="${Math.floor(index/4)*100}">
                    <div class="facility-card">
                        <div class="facility-icon">
                            <i class="${facility.icon}"></i>
                        </div>
                        <h4>${facility.title}</h4>
                        <p>${facility.desc}</p>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    // === ساخت گالری ===
    function renderGallery() {
        const container = document.getElementById('galleryGrid');
        if (!container) return;

        let html = '';
        galleryImages.forEach((img) => {
            html += `
                <div class="gallery-item">
                    <img class="lazy-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" data-src="${img.src}" alt="${img.title}">
                    <div class="gallery-caption">
                        <h5>${img.title}</h5>
                        <p>${img.desc}</p>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;
    }

    // === مقداردهی اولیه ===
    function init() {
        renderFacilities();
        renderGallery();

        // راه‌اندازی دوباره lazy loading برای تصاویر جدید
        if (window.app && typeof window.app.initLazyLoading === 'function') {
            window.app.initLazyLoading();
        } else {
            // fallback
            document.querySelectorAll('.lazy-image').forEach(img => {
                const src = img.getAttribute('data-src');
                if (src) {
                    img.src = src;
                    img.classList.add('loaded');
                }
            });
        }
        // راه‌اندازی دوباره AOS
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