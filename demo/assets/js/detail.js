/**
 * detail.js - اسکریپت مشترک صفحه جزئیات (اتاق و سوئیت)
 * پردیس رزرو - Pardis Reserve
 */
(function() {
    'use strict';

    const urlParams = new URLSearchParams(window.location.search);
    const itemId = parseInt(urlParams.get('id'));

    // تشخیص نوع آیتم بر اساس نام فایل در URL
    const isSuite = window.location.pathname.includes('suite-detail');
    const dataSource = isSuite ? (window.PardisSuitesData || []) : (window.PardisRoomsData || []);
    const itemTypeParam = isSuite ? 'suite' : 'room';   // برای لینک رزرو

    const detailContent = document.getElementById('roomDetailContent');
    const notFoundEl = document.getElementById('roomNotFound');
    const breadcrumbRoom = document.getElementById('breadcrumbRoom');
    const itemDetailTitle = document.getElementById('roomDetailTitle');
    const similarSection = document.getElementById('similarRoomsSection');
    const similarGrid = document.getElementById('similarRoomsGrid');

    function formatPrice(price) {
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    function getItemById(id) {
        return dataSource.find(item => item.id === id) || null;
    }

    function renderStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5 ? 1 : 0;
        let html = '';
        for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
        if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
        return html;
    }

    // نگاشت کامل امکانات برای اتاق‌ها و سوئیت‌ها
    const amenityMap = {
        wifi: { icon: 'fa-wifi', label: 'وای‌فای' },
        pool: { icon: 'fa-person-swimming', label: 'استخر' },
        spa: { icon: 'fa-spa', label: 'اسپا' },
        breakfast: { icon: 'fa-mug-saucer', label: 'صبحانه' },
        parking: { icon: 'fa-square-parking', label: 'پارکینگ' },
        ac: { icon: 'fa-snowflake', label: 'تهویه مطبوع' },
        tv: { icon: 'fa-tv', label: 'تلویزیون' },
        minibar: { icon: 'fa-glass-water', label: 'مینی‌بار' },
        jacuzzi: { icon: 'fa-hot-tub-person', label: 'جکوزی' },
        butler: { icon: 'fa-bell-concierge', label: 'باتلر' },
        balcony: { icon: 'fa-sun', label: 'بالکن' },
        fireplace: { icon: 'fa-fire', label: 'شومینه' }
    };

    function getItemImages(item) {
        const img = item.image || item.img || 'assets/img/Untitled.jpg';
        return Array(4).fill(img);
    }

    function renderItemDetail(item) {
        breadcrumbRoom.textContent = item.name;
        itemDetailTitle.textContent = item.name;

        const images = getItemImages(item);
        // تشخیص نوع بج برای نمایش
        let typeLabel = '';
        if (isSuite) {
            const typeMap = { junior: 'جونیور', royal: 'رویال', presidential: 'پرزیدنتال' };
            typeLabel = typeMap[item.type] || item.type;
        } else {
            typeLabel = item.type === 'suite' ? 'سوئیت' : (item.type === 'deluxe' ? 'دلوکس' : 'استاندارد');
        }

        const carouselId = 'heroCarousel';
        const indicatorsHTML = images.map((_, idx) =>
            `<button type="button" data-bs-target="#${carouselId}" data-bs-slide-to="${idx}" class="${idx === 0 ? 'active' : ''}" aria-label="اسلاید ${idx+1}"></button>`
        ).join('');

        const slidesHTML = images.map((img, idx) =>
            `<div class="carousel-item ${idx === 0 ? 'active' : ''}">
                <img src="${img}" alt="${item.name} - تصویر ${idx+1}" loading="lazy" onclick="openLightbox('${img}')">
            </div>`
        ).join('');

        const carouselHTML = `
            <div class="room-hero-carousel" data-aos="fade-up">
                <div id="${carouselId}" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="5000">
                    <div class="carousel-indicators">${indicatorsHTML}</div>
                    <div class="carousel-inner">${slidesHTML}</div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#${carouselId}" data-bs-slide="prev">
                        <i class="fa-solid fa-chevron-right"></i>
                        <span class="visually-hidden">قبلی</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#${carouselId}" data-bs-slide="next">
                        <i class="fa-solid fa-chevron-left"></i>
                        <span class="visually-hidden">بعدی</span>
                    </button>
                    <div class="carousel-overlay"></div>
                </div>
            </div>
        `;

        const amenitiesHTML = item.amenities.map(am => {
            const mapped = amenityMap[am] || { icon: 'fa-check', label: am };
            return `<div class="amenity-item"><i class="fa-solid ${mapped.icon}"></i> ${mapped.label}</div>`;
        }).join('');

        const html = `
            ${carouselHTML}
            <div class="row g-4">
                <div class="col-lg-8">
                    <div class="room-detail-header" data-aos="fade-up">
                        <div class="room-title-group">
                            <span class="room-type-badge">${typeLabel}</span>
                            <h2>${item.name}</h2>
                            <div class="room-meta">
                                <span><i class="fa-solid fa-user"></i> ${item.capacity} نفر</span>
                                <span><i class="fa-solid fa-maximize"></i> ${item.size} متر مربع</span>
                                <span><i class="fa-solid fa-star text-warning"></i> ${item.rating}</span>
                            </div>
                        </div>
                        <div class="price-card">
                            <span class="price-value-large">${formatPrice(item.price)}</span>
                            <span class="price-unit">تومان / هر شب</span>
                            <div class="rating-badge">${renderStars(item.rating)} ${item.rating}</div>
                        </div>
                    </div>
                    <div class="mb-5" data-aos="fade-up">
                        <h3 class="detail-section-title">توضیحات</h3>
                        <p class="text-muted">${item.description}</p>
                        <p>${item.name} با مساحت ${item.size} متر مربع، اقامتی دلنشین و راحت را برای شما فراهم می‌کند.</p>
                    </div>
                    <div class="mb-5" data-aos="fade-up">
                        <h3 class="detail-section-title">امکانات</h3>
                        <div class="amenities-grid">${amenitiesHTML}</div>
                    </div>
                </div>
                <div class="col-lg-4" data-aos="fade-left">
                    <div class="booking-card">
                        <h4 class="mb-4">رزرو این ${isSuite ? 'سوئیت' : 'اتاق'}</h4>
                        <form id="bookingForm" novalidate>
                            <div class="mb-3">
                                <label class="form-label">تاریخ ورود</label>
                                <input type="text" class="form-control date-picker" placeholder="انتخاب تاریخ" id="checkinDate" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">تاریخ خروج</label>
                                <input type="text" class="form-control date-picker" placeholder="انتخاب تاریخ" id="checkoutDate" required>
                            </div>
                            <div class="mb-4">
                                <label class="form-label">تعداد مهمان</label>
                                <select class="form-select" id="guestCount">
                                    ${Array.from({length: item.capacity}, (_, i) => i+1).map(n => `<option value="${n}">${n} نفر</option>`).join('')}
                                </select>
                            </div>
                            <button type="submit" class="btn btn-book-now w-100">
                                <i class="fa-solid fa-cart-shopping me-2"></i> رزرو نهایی
                            </button>
                        </form>
                        <p class="text-muted small mt-3 text-center">پشتیبانی ۲۴/۷ | کنسلی رایگان</p>
                    </div>
                </div>
            </div>
        `;

        detailContent.innerHTML = html;

        document.getElementById('bookingForm').addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = `booking.html?${itemTypeParam}=${item.id}`;
        });
    }

    function renderSimilarItems(currentItem) {
        const similar = dataSource.filter(item => item.type === currentItem.type && item.id !== currentItem.id).slice(0, 3);
        if (similar.length === 0) return;

        similarSection.style.display = 'block';
        similarGrid.innerHTML = similar.map(item => {
            const typeLabel = isSuite ? item.type : (item.type === 'suite' ? 'سوئیت' : (item.type === 'deluxe' ? 'دلوکس' : 'استاندارد'));
            return `
                <div class="room-card-advanced">
                    <div class="room-image-wrapper">
                        <img src="${item.image || item.img || 'assets/img/Untitled.jpg'}" alt="${item.name}" class="lazy-image loaded">
                    </div>
                    <div class="room-card-body">
                        <div class="room-meta-info">
                            <span><i class="fa-solid fa-user"></i> ${item.capacity} نفر</span>
                            <span><i class="fa-solid fa-maximize"></i> ${item.size} متر</span>
                        </div>
                        <h3 class="room-name">${item.name}</h3>
                        <p class="room-description">${item.description}</p>
                        <div class="room-footer">
                            <div class="room-price">
                                <span class="price-value">${formatPrice(item.price)}</span>
                                <span class="price-unit">تومان / شب</span>
                            </div>
                            <div class="room-buttons">
                                <a href="${isSuite ? 'suite-detail.html' : 'room-detail.html'}?id=${item.id}" class="btn-room-detail">
                                    <i class="fa-solid fa-circle-info"></i> جزئیات
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (window.app && window.app.initLazyLoading) window.app.initLazyLoading();
    }

    window.openLightbox = function(imageSrc) {
        const existing = document.getElementById('lightboxModal');
        if (existing) existing.remove();

        const modalHTML = `
            <div class="modal lightbox-modal fade" id="lightboxModal" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-body">
                            <button type="button" class="lightbox-close" data-bs-dismiss="modal" aria-label="بستن">&times;</button>
                            <img src="${imageSrc}" alt="نمایش بزرگ تصویر">
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        const modalEl = document.getElementById('lightboxModal');
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
        modalEl.addEventListener('hidden.bs.modal', () => modalEl.remove());
    };

    function init() {
        const item = getItemById(itemId);
        if (!item) {
            notFoundEl.classList.remove('d-none');
            detailContent.innerHTML = '';
            breadcrumbRoom.textContent = isSuite ? 'سوئیت' : 'اتاق';
            return;
        }
        notFoundEl.classList.add('d-none');
        renderItemDetail(item);
        renderSimilarItems(item);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();