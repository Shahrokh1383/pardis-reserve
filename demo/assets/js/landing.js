/**
 * landing.js - اسکریپت‌های اختصاصی صفحه لندینگ
 * پردیس رزرو - Pardis Reserve
 */

(function() {
    'use strict';

    // === کاروسل نظرات مشتریان ===
    function initTestimonialCarousel() {
        const carousel = document.getElementById('testimonialCarousel');
        const dotsContainer = document.getElementById('carouselDots');
        const prevBtn = document.getElementById('carouselPrev');
        const nextBtn = document.getElementById('carouselNext');
        
        if (!carousel) return;
        
        // داده‌های نظرات
        const testimonials = [
            {
                name: 'سارا محمدی',
                role: 'مهمان ویژه',
                text: 'اقامت در هتل پردیس فراتر از انتظارم بود. خدمات عالی، اتاق‌های تمیز و مدرن، و پرسنل بسیار خوش‌برخورد. حتماً دوباره برمی‌گردم.',
                avatar: 'https://i.pravatar.cc/150?img=47',
                stars: 5
            },
            {
                name: 'علی رضایی',
                role: 'توریست',
                text: 'بهترین تجربه سفرم به ایران! رستوران هتل غذاهای بی‌نظیری داشت و اسپا واقعاً عالی بود. همه چیز درجه یک.',
                avatar: 'https://i.pravatar.cc/150?img=12',
                stars: 5
            },
            {
                name: 'مریم حسینی',
                role: 'مسافر کاری',
                text: 'موقعیت مکانی عالی، اینترنت پرسرعت و اتاق کنفرانس مجهز. برای سفرهای کاری بهترین انتخابه.',
                avatar: 'https://i.pravatar.cc/150?img=26',
                stars: 4
            },
            {
                name: 'رضا کریمی',
                role: 'خانواده',
                text: 'با خانواده اومدیم و همه راضی بودن. استخر و فضای بازی بچه‌ها عالی بود. پرسنل با بچه‌ها خیلی مهربون بودن.',
                avatar: 'https://i.pravatar.cc/150?img=53',
                stars: 5
            },
            {
                name: 'نرگس امینی',
                role: 'زوج',
                text: 'سوئیت رویال برای ماه عسلمون فوق‌العاده بود. چشم‌انداز کوه و جکوزی خصوصی تجربه‌ای رویایی ساخت.',
                avatar: 'https://i.pravatar.cc/150?img=44',
                stars: 5
            }
        ];
        
        let currentIndex = 0;
        let autoplayInterval;
        
        // ساخت اسلایدها
        function createSlides() {
            carousel.innerHTML = '';
            dotsContainer.innerHTML = '';
            
            testimonials.forEach((item, index) => {
                const slide = document.createElement('div');
                slide.className = 'testimonial-slide';
                slide.innerHTML = `
                    <img class="testimonial-avatar lazy-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" data-src="${item.avatar}" alt="${item.name}">
                    <div class="testimonial-stars">
                        ${Array(item.stars).fill('<i class="fa-solid fa-star"></i>').join('')}
                        ${item.stars < 5 ? Array(5 - item.stars).fill('<i class="fa-regular fa-star"></i>').join('') : ''}
                    </div>
                    <p class="testimonial-text">«${item.text}»</p>
                    <h5 class="testimonial-name">${item.name}</h5>
                    <span class="testimonial-role">${item.role}</span>
                `;
                carousel.appendChild(slide);
                
                // دات
                const dot = document.createElement('span');
                dot.className = 'carousel-dot';
                dot.addEventListener('click', () => goToSlide(index));
                dotsContainer.appendChild(dot);
            });
        }
        
        // بروزرسانی موقعیت اسلایدها
        function updateSlides() {
            const slides = carousel.querySelectorAll('.testimonial-slide');
            const dots = dotsContainer.querySelectorAll('.carousel-dot');
            
            slides.forEach((slide, index) => {
                slide.classList.remove('active', 'prev', 'next', 'hidden');
                
                if (index === currentIndex) {
                    slide.classList.add('active');
                } else if (index === (currentIndex - 1 + testimonials.length) % testimonials.length) {
                    slide.classList.add('prev');
                } else if (index === (currentIndex + 1) % testimonials.length) {
                    slide.classList.add('next');
                } else {
                    slide.classList.add('hidden');
                }
            });
            
            // بروزرسانی دات‌ها
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
            
            // لود آواتار اسلاید فعال
            const activeSlide = slides[currentIndex];
            const avatar = activeSlide.querySelector('.testimonial-avatar');
            if (avatar && avatar.hasAttribute('data-src')) {
                avatar.src = avatar.getAttribute('data-src');
                avatar.classList.add('loaded');
                avatar.removeAttribute('data-src');
            }
        }
        
        function goToSlide(index) {
            currentIndex = index;
            updateSlides();
            resetAutoplay();
        }
        
        function nextSlide() {
            currentIndex = (currentIndex + 1) % testimonials.length;
            updateSlides();
            resetAutoplay();
        }
        
        function prevSlide() {
            currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
            updateSlides();
            resetAutoplay();
        }
        
        function resetAutoplay() {
            clearInterval(autoplayInterval);
            autoplayInterval = setInterval(nextSlide, 5000);
        }
        
        // Event listeners
        prevBtn?.addEventListener('click', prevSlide);
        nextBtn?.addEventListener('click', nextSlide);
        
        // تاچ و سویپ برای موبایل
        let touchStartX = 0;
        let touchEndX = 0;
        
        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        });
        
        // مقداردهی اولیه
        createSlides();
        updateSlides();
        autoplayInterval = setInterval(nextSlide, 5000);
    }

    // === تنظیم تاریخ پیش‌فرض جستجو ===
    function initSearchDates() {
        const checkIn = document.getElementById('checkIn');
        const checkOut = document.getElementById('checkOut');
        
        if (checkIn && checkOut) {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            checkIn.value = today.toISOString().split('T')[0];
            checkOut.value = tomorrow.toISOString().split('T')[0];
            
            // محدودیت تاریخ
            checkIn.setAttribute('min', today.toISOString().split('T')[0]);
            checkOut.setAttribute('min', tomorrow.toISOString().split('T')[0]);
            
            checkIn.addEventListener('change', () => {
                const newCheckOut = new Date(checkIn.value);
                newCheckOut.setDate(newCheckOut.getDate() + 1);
                checkOut.setAttribute('min', newCheckOut.toISOString().split('T')[0]);
                if (checkOut.value <= checkIn.value) {
                    checkOut.value = newCheckOut.toISOString().split('T')[0];
                }
            });
        }
    }

    // === Init ===
    function init() {
        initTestimonialCarousel();
        initSearchDates();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();