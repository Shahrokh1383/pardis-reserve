/**
 * dashboard.js - داشبورد کاربری
 * پردیس رزرو
 */

(function() {
    'use strict';

    // داده‌های نمونه کاربر
    const mockUser = {
        name: 'کاربر',
        email: 'user@example.com',
        phone: '09123456789'
    };

    // داده‌های رزروهای نمونه
    const bookings = [
        { id: 101, roomName: 'اتاق دلوکس', checkIn: '۱۴۰۴/۰۲/۱۵', checkOut: '۱۴۰۴/۰۲/۱۸', status: 'upcoming', price: '۲,۵۰۰,۰۰۰' },
        { id: 102, roomName: 'سوئیت رویال', checkIn: '۱۴۰۳/۱۲/۱۰', checkOut: '۱۴۰۳/۱۲/۱۲', status: 'past', price: '۵,۸۰۰,۰۰۰', reviewed: false },
        { id: 103, roomName: 'اتاق استاندارد', checkIn: '۱۴۰۳/۱۱/۰۵', checkOut: '۱۴۰۳/۱۱/۰۷', status: 'past', price: '۱,۲۰۰,۰۰۰', reviewed: true },
        { id: 104, roomName: 'اتاق دلوکس', checkIn: '۱۴۰۴/۰۳/۲۰', checkOut: '۱۴۰۴/۰۳/۲۲', status: 'upcoming', price: '۲,۵۰۰,۰۰۰' }
    ];

    const reviews = [
        { roomName: 'اتاق استاندارد', rating: 5, title: 'عالی', text: 'همه چیز بی‌نظیر بود.' }
    ];

    const discounts = [
        { code: 'WELCOME20', amount: '۲۰٪', desc: 'تخفیف اولین رزرو', expire: '۱۴۰۴/۰۶/۳۰' }
    ];

    // المان‌های DOM
    const sidebarLinks = document.querySelectorAll('.sidebar-nav .nav-link[data-section]');
    const sections = document.querySelectorAll('.content-section');
    const bookingsContainer = document.getElementById('bookingsContainer');
    const reviewsContainer = document.getElementById('reviewsContainer');
    const discountsContainer = document.getElementById('discountsContainer');
    const upcomingList = document.getElementById('upcomingBookingsList');
    const activeCount = document.getElementById('activeBookingsCount');
    const pastCount = document.getElementById('pastBookingsCount');
    const discountCount = document.getElementById('discountCodesCount');
    const filterBtns = document.querySelectorAll('.btn-filter-booking');

    let currentFilter = 'all';

    // تعویض بخش‌ها
    function switchSection(sectionName) {
        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(`section-${sectionName}`).classList.add('active');
        sidebarLinks.forEach(link => link.classList.remove('active'));
        document.querySelector(`.sidebar-nav .nav-link[data-section="${sectionName}"]`).classList.add('active');
    }

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            switchSection(section);
        });
    });

    // رندر رزروها
    function renderBookings(filter = 'all') {
        const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);
        let html = '';
        filtered.forEach(b => {
            html += `
                <div class="booking-card">
                    <div class="booking-info">
                        <h5>${b.roomName}</h5>
                        <p>ورود: ${b.checkIn} | خروج: ${b.checkOut}</p>
                        <small>قیمت: ${b.price} تومان</small>
                    </div>
                    <div>
                        <span class="booking-status status-${b.status}">${b.status === 'upcoming' ? 'آینده' : b.status === 'active' ? 'فعال' : 'گذشته'}</span>
                        ${b.status === 'past' && !b.reviewed ? `<a href="submit-review.html?booking_id=${b.id}" class="btn btn-review btn-sm mt-2">ثبت نظر</a>` : ''}
                    </div>
                </div>
            `;
        });
        bookingsContainer.innerHTML = html || '<p class="text-muted">هیچ رزروی یافت نشد.</p>';
    }

    // رندر نظرات
    function renderReviews() {
        let html = '';
        reviews.forEach(r => {
            const stars = Array(r.rating).fill('<i class="fa-solid fa-star text-warning"></i>').join('');
            html += `
                <div class="review-item">
                    <h6>${r.roomName}</h6>
                    <div>${stars}</div>
                    <p>${r.title}: ${r.text}</p>
                </div>
            `;
        });
        reviewsContainer.innerHTML = html || '<p class="text-muted">هنوز نظری ثبت نکرده‌اید.</p>';
    }

    // رندر کدهای تخفیف
    function renderDiscounts() {
        let html = '';
        discounts.forEach(d => {
            html += `
                <div class="discount-card">
                    <div>
                        <span class="discount-code">${d.code}</span>
                        <p class="mb-0">${d.desc} - اعتبار تا ${d.expire}</p>
                    </div>
                    <span class="badge bg-primary">${d.amount} تخفیف</span>
                </div>
            `;
        });
        discountsContainer.innerHTML = html || '<p class="text-muted">کد تخفیفی موجود نیست.</p>';
    }

    // بروزرسانی آمار
    function updateStats() {
        activeCount.textContent = bookings.filter(b => b.status === 'active' || b.status === 'upcoming').length;
        pastCount.textContent = bookings.filter(b => b.status === 'past').length;
        discountCount.textContent = discounts.length;
        // رزروهای آینده در پیشخوان
        const upcoming = bookings.filter(b => b.status === 'upcoming');
        let upcomingHtml = '';
        upcoming.forEach(b => {
            upcomingHtml += `<a href="#" class="list-group-item list-group-item-action">${b.roomName} - ${b.checkIn} تا ${b.checkOut}</a>`;
        });
        upcomingList.innerHTML = upcomingHtml || '<p class="text-muted p-3">رزرو آینده‌ای ندارید.</p>';
    }

    // فیلترهای رزرو
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.getAttribute('data-status');
            renderBookings(currentFilter);
        });
    });

    // راه‌اندازی اولیه
    function init() {
        switchSection('overview');
        renderBookings();
        renderReviews();
        renderDiscounts();
        updateStats();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();