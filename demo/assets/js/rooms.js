/**
 * rooms.js - اسکریپت‌های صفحه اتاق‌ها
 * پردیس رزرو - Pardis Reserve
 */

(function() {
    'use strict';

    // === داده‌های اتاق‌ها (استاتیک برای دمو) ===
    const roomsData = [
        {
            id: 1,
            name: 'اتاق استاندارد یک‌نفره',
            type: 'standard',
            capacity: 1,
            size: 25,
            price: 850000,
            rating: 4.2,
            image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop',
            description: 'اتاقی دنج و اقتصادی با چشم‌انداز شهر، مناسب سفرهای کاری کوتاه.',
            badges: [],
            amenities: ['wifi', 'ac', 'tv', 'breakfast']
        },
        {
            id: 2,
            name: 'اتاق استاندارد دو نفره',
            type: 'standard',
            capacity: 2,
            size: 35,
            price: 1200000,
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1566669437685-7041a01db1d1?q=80&w=2070&auto=format&fit=crop',
            description: 'اتاق استاندارد با تخت دو نفره کینگ، حمام خصوصی و منظره کوه.',
            badges: ['popular'],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast']
        },
        {
            id: 3,
            name: 'اتاق دلوکس سه نفره',
            type: 'deluxe',
            capacity: 3,
            size: 50,
            price: 2500000,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop',
            description: 'اتاق دلوکس با بالکن اختصاصی، مینی‌بار و فضای نشیمن اضافه.',
            badges: ['special'],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast', 'pool', 'parking']
        },
        {
            id: 4,
            name: 'اتاق دلوکس دو نفره',
            type: 'deluxe',
            capacity: 2,
            size: 45,
            price: 2200000,
            rating: 4.6,
            image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1974&auto=format&fit=crop',
            description: 'اتاق دلوکس مدرن با طراحی شیک و چشم‌انداز باغ.',
            badges: [],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast', 'spa']
        },
        {
            id: 5,
            name: 'سوئیت جونیور',
            type: 'suite',
            capacity: 2,
            size: 60,
            price: 3800000,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
            description: 'سوئیت جونیور با نشیمن مجزا، جکوزی و سرویس اختصاصی.',
            badges: ['special'],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast', 'pool', 'spa', 'parking']
        },
        {
            id: 6,
            name: 'سوئیت رویال',
            type: 'suite',
            capacity: 4,
            size: 90,
            price: 5800000,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070&auto=format&fit=crop',
            description: 'سوئیت مجلل با دو اتاق خواب، سالن پذیرایی، جکوزی و سرویس باتلر.',
            badges: ['special', 'popular'],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast', 'pool', 'spa', 'parking']
        },
        {
            id: 7,
            name: 'اتاق استاندارد خانوادگی',
            type: 'standard',
            capacity: 4,
            size: 40,
            price: 1800000,
            rating: 4.3,
            image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop',
            description: 'اتاق بزرگ با دو تخت دو نفره، مناسب خانواده‌ها.',
            badges: [],
            amenities: ['wifi', 'ac', 'tv', 'breakfast', 'parking']
        },
        {
            id: 8,
            name: 'اتاق دلوکس یک‌نفره بیزینس',
            type: 'deluxe',
            capacity: 1,
            size: 30,
            price: 1700000,
            rating: 4.4,
            image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop',
            description: 'مناسب سفرهای کاری با میز کار اختصاصی و اینترنت پرسرعت.',
            badges: [],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast']
        },
        {
            id: 9,
            name: 'سوئیت پانوراما',
            type: 'suite',
            capacity: 3,
            size: 75,
            price: 4500000,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
            description: 'چشم‌انداز ۱۸۰ درجه به کوه و شهر، تراس خصوصی و امکانات لوکس.',
            badges: ['special'],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast', 'pool', 'spa', 'parking']
        },
        {
            id: 10,
            name: 'اتاق اکونومی دو نفره',
            type: 'standard',
            capacity: 2,
            size: 22,
            price: 650000,
            rating: 4.0,
            image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2070&auto=format&fit=crop',
            description: 'گزینه اقتصادی با تمام امکانات ضروری برای اقامت کوتاه.',
            badges: [],
            amenities: ['wifi', 'ac', 'tv']
        },
        {
            id: 11,
            name: 'اتاق دلوکس پلاس',
            type: 'deluxe',
            capacity: 3,
            size: 55,
            price: 2800000,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1958&auto=format&fit=crop',
            description: 'اتاق دلوکس با تراس کوچک و منظره استخر.',
            badges: ['popular'],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast', 'pool']
        },
        {
            id: 12,
            name: 'سوئیت پرزیدنتال',
            type: 'suite',
            capacity: 4,
            size: 110,
            price: 7500000,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1580493529758-a9b7d9c6b9b2?q=80&w=2070&auto=format&fit=crop',
            description: 'بالاترین سطح اقامت با سرویس ویژه، تراس بزرگ و امکانات VIP.',
            badges: ['special', 'popular'],
            amenities: ['wifi', 'ac', 'tv', 'minibar', 'breakfast', 'pool', 'spa', 'parking']
        }
    ];

    // === DOM Elements ===
    const roomsGrid = document.getElementById('roomsGrid');
    const paginationWrapper = document.getElementById('paginationWrapper');
    const resultCount = document.getElementById('resultCount');
    const noResults = document.getElementById('noResults');
    const filterType = document.getElementById('filterType');
    const filterCapacity = document.getElementById('filterCapacity');
    const filterPriceMin = document.getElementById('filterPriceMin');
    const filterPriceMax = document.getElementById('filterPriceMax');
    const sortBy = document.getElementById('sortBy');
    const amenitiesCheckboxes = document.querySelectorAll('#amenitiesCheckboxes input[type="checkbox"]');
    const clearFiltersBtn = document.getElementById('clearFiltersBtn');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const filterToggleBtn = document.getElementById('filterToggleBtn');
    const filterBarBody = document.getElementById('filterBarBody');

    const ITEMS_PER_PAGE = 6;
    let currentPage = 1;
    let filteredRooms = [...roomsData];

    // === تبدیل اعداد به فرمت تومان ===
    function formatPrice(price) {
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    // === دریافت لیست امکانات انتخاب شده ===
    function getSelectedAmenities() {
        const selected = [];
        amenitiesCheckboxes.forEach(cb => {
            if (cb.checked) selected.push(cb.value);
        });
        return selected;
    }

    // === اعمال فیلترها ===
    function applyFilters() {
        const type = filterType.value;
        const capacity = filterCapacity.value;
        const priceMin = parseInt(filterPriceMin.value) || 0;
        const priceMax = parseInt(filterPriceMax.value) || Infinity;
        const selectedAmenities = getSelectedAmenities();

        filteredRooms = roomsData.filter(room => {
            if (type !== 'all' && room.type !== type) return false;
            if (capacity !== 'all' && room.capacity < parseInt(capacity)) return false;
            if (room.price < priceMin || room.price > priceMax) return false;
            if (selectedAmenities.length > 0) {
                return selectedAmenities.every(am => room.amenities.includes(am));
            }
            return true;
        });

        // اعمال مرتب‌سازی
        const sortValue = sortBy.value;
        switch(sortValue) {
            case 'price-asc':
                filteredRooms.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filteredRooms.sort((a, b) => b.price - a.price);
                break;
            case 'rating-desc':
                filteredRooms.sort((a, b) => b.rating - a.rating);
                break;
            default:
                // پیش‌فرض بر اساس id
                filteredRooms.sort((a, b) => a.id - b.id);
        }

        currentPage = 1;
        renderRooms();
    }

    // === رندر کارت اتاق ===
    function createRoomCard(room) {
        const badgeHTML = room.badges.map(badge => {
            let cls = 'room-badge';
            let text = '';
            if (badge === 'special') { cls += ' room-badge-special'; text = 'ویژه'; }
            if (badge === 'popular') { cls += ' room-badge-popular'; text = 'پرفروش'; }
            return `<span class="${cls}">${text}</span>`;
        }).join('');

        const amenitiesIcons = {
            wifi: '<i class="fa-solid fa-wifi"></i> وای‌فای',
            pool: '<i class="fa-solid fa-person-swimming"></i> استخر',
            spa: '<i class="fa-solid fa-spa"></i> اسپا',
            breakfast: '<i class="fa-solid fa-mug-saucer"></i> صبحانه',
            parking: '<i class="fa-solid fa-square-parking"></i> پارکینگ',
            ac: '<i class="fa-solid fa-snowflake"></i> تهویه',
            tv: '<i class="fa-solid fa-tv"></i> تلویزیون',
            minibar: '<i class="fa-solid fa-glass-water"></i> مینی‌بار'
        };

        const amenitiesHTML = room.amenities.slice(0, 4).map(am => 
            `<span>${amenitiesIcons[am] || am}</span>`
        ).join('');

        const starsHTML = Array(Math.floor(room.rating)).fill('<i class="fa-solid fa-star"></i>').join('');
        const halfStar = room.rating % 1 >= 0.5 ? '<i class="fa-solid fa-star-half-stroke"></i>' : '';

        return `
            <div class="room-card-advanced">
                <div class="room-image-wrapper">
                    <img class="lazy-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" data-src="${room.image}" alt="${room.name}">
                    ${badgeHTML}
                </div>
                <div class="room-card-body">
                    <div class="room-meta-info">
                        <span><i class="fa-solid fa-user"></i> ${room.capacity} نفر</span>
                        <span><i class="fa-solid fa-maximize"></i> ${room.size} متر</span>
                    </div>
                    <h3 class="room-name">${room.name}</h3>
                    <p class="room-description">${room.description}</p>
                    <div class="room-amenities-icons">
                        ${amenitiesHTML}
                        ${room.amenities.length > 4 ? `<span>+${room.amenities.length - 4} مورد دیگر</span>` : ''}
                    </div>
                    <div class="room-footer">
                        <div class="room-price">
                            <div class="room-rating">
                                ${starsHTML}${halfStar}
                                <small>${room.rating}</small>
                            </div>
                            <span class="price-value">${formatPrice(room.price)}</span>
                            <span class="price-unit">تومان / شب</span>
                        </div>
                        <div class="room-buttons">
                            <a href="room-detail.html?id=${room.id}" class="btn-room-detail">
                                <i class="fa-solid fa-circle-info"></i> جزئیات
                            </a>
                            <a href="booking.html?room=${room.id}" class="btn-room-book">
                                <i class="fa-solid fa-cart-shopping"></i> رزرو
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // === رندر کلی ===
    function renderRooms() {
        // بروزرسانی تعداد نتایج
        resultCount.textContent = filteredRooms.length;

        // مدیریت حالت خالی
        if (filteredRooms.length === 0) {
            roomsGrid.innerHTML = '';
            paginationWrapper.innerHTML = '';
            noResults.classList.remove('d-none');
            return;
        }
        noResults.classList.add('d-none');

        // محاسبه صفحه‌بندی
        const totalPages = Math.ceil(filteredRooms.length / ITEMS_PER_PAGE);
        if (currentPage > totalPages) currentPage = totalPages;
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        const paginatedRooms = filteredRooms.slice(start, start + ITEMS_PER_PAGE);

        // ساخت کارت‌ها
        roomsGrid.innerHTML = paginatedRooms.map(room => createRoomCard(room)).join('');

        // راه‌اندازی lazy loading برای تصاویر جدید
        if (window.app && window.app.initLazyLoading) {
            window.app.initLazyLoading();
        } else {
            // fallback
            const lazyImages = roomsGrid.querySelectorAll('.lazy-image');
            lazyImages.forEach(img => {
                const src = img.getAttribute('data-src');
                if (src) {
                    img.src = src;
                    img.classList.add('loaded');
                }
            });
        }

        // رندر پاگینیشن
        renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
        if (totalPages <= 1) {
            paginationWrapper.innerHTML = '';
            return;
        }

        let html = '<ul class="pagination">';
        
        // دکمه قبلی
        html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
                    <a class="page-link" data-page="${currentPage - 1}" aria-label="قبلی"><i class="fa-solid fa-chevron-right"></i></a>
                 </li>`;

        // شماره صفحات
        for (let i = 1; i <= totalPages; i++) {
            html += `<li class="page-item ${i === currentPage ? 'active' : ''}">
                        <a class="page-link" data-page="${i}">${i}</a>
                     </li>`;
        }

        // دکمه بعدی
        html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
                    <a class="page-link" data-page="${currentPage + 1}" aria-label="بعدی"><i class="fa-solid fa-chevron-left"></i></a>
                 </li>`;

        html += '</ul>';
        paginationWrapper.innerHTML = html;

        // رویداد کلیک بر روی شماره صفحات
        paginationWrapper.querySelectorAll('.page-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const page = parseInt(this.getAttribute('data-page'));
                if (page && page >= 1 && page <= totalPages) {
                    currentPage = page;
                    renderRooms();
                    window.scrollTo({ top: document.querySelector('.filter-bar-wrapper').offsetTop - 100, behavior: 'smooth' });
                }
            });
        });
    }

    // === Event Listeners ===
    function initFilters() {
        // تغییر فیلترها
        filterType.addEventListener('change', applyFilters);
        filterCapacity.addEventListener('change', applyFilters);
        filterPriceMin.addEventListener('input', debounce(applyFilters, 500));
        filterPriceMax.addEventListener('input', debounce(applyFilters, 500));
        sortBy.addEventListener('change', applyFilters);
        amenitiesCheckboxes.forEach(cb => cb.addEventListener('change', applyFilters));

        // پاکسازی فیلترها
        clearFiltersBtn.addEventListener('click', clearAllFilters);
        resetFiltersBtn.addEventListener('click', clearAllFilters);

        // تاگل فیلترها در موبایل
        if (filterToggleBtn && filterBarBody) {
            filterToggleBtn.addEventListener('click', () => {
                filterBarBody.classList.toggle('show');
                if (filterBarBody.classList.contains('show')) {
                    filterBarBody.style.maxHeight = filterBarBody.scrollHeight + 'px';
                    filterBarBody.style.opacity = '1';
                } else {
                    filterBarBody.style.maxHeight = '0';
                    filterBarBody.style.opacity = '0';
                }
            });
        }
    }

    function clearAllFilters() {
        filterType.value = 'all';
        filterCapacity.value = 'all';
        filterPriceMin.value = '';
        filterPriceMax.value = '';
        sortBy.value = 'default';
        amenitiesCheckboxes.forEach(cb => cb.checked = false);
        applyFilters();
    }

    // === تابع debounce ===
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // === مقداردهی اولیه ===
    function init() {
        // نمایش همه اتاق‌ها در ابتدا
        filteredRooms = [...roomsData];
        sortBy.value = 'default';
        renderRooms();
        initFilters();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    window.PardisRoomsData = roomsData;
})();