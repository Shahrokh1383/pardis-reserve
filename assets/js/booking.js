/**
 * booking.js - اسکریپت صفحه رزرو (پشتیبانی از اتاق و سوئیت)
 * پردیس رزرو - Pardis Reserve
 */
(function() {
    'use strict';

    const urlParams = new URLSearchParams(window.location.search);
    const roomId = parseInt(urlParams.get('room'));
    const suiteId = parseInt(urlParams.get('suite'));

    const formContainer = document.getElementById('bookingFormContainer');
    const sidebarContainer = document.getElementById('bookingSidebar');
    const breadcrumbRoomLink = document.getElementById('breadcrumbRoomLink');

    let selectedItem = null;        // آیتم انتخاب‌شده (اتاق یا سوئیت)
    let currentStep = 1;
    const TOTAL_STEPS = 3;

    const bookingData = {
        itemId: null,
        itemType: '',       // 'room' یا 'suite'
        checkin: '',
        checkout: '',
        guests: 1,
        name: '',
        phone: '',
        email: '',
        requests: ''
    };

    function formatPrice(price) {
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    function calculateNights(checkin, checkout) {
        if (!checkin || !checkout) return 0;
        const d1 = new Date(checkin);
        const d2 = new Date(checkout);
        return Math.max(0, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)));
    }

    // دریافت آیتم از هر دو منبع (با تبدیل ID به رشته برای جلوگیری از عدم تطابق نوع)
    function getItemById(id, type) {
        if (!id && id !== 0) return null;
        const idStr = String(id);  // کلید: تبدیل به رشته
        if (type === 'room' && window.PardisRoomsData) {
            return window.PardisRoomsData.find(r => String(r.id) === idStr) || null;
        } else if (type === 'suite' && window.PardisSuitesData) {
            return window.PardisSuitesData.find(s => String(s.id) === idStr) || null;
        }
        return null;
    }

    function renderSidebar() {
        if (!selectedItem) {
            sidebarContainer.innerHTML = `
                <div class="booking-summary text-center text-muted">
                    <i class="fa-solid fa-bed fa-2x mb-3"></i>
                    <p>آیتمی انتخاب نشده است</p>
                </div>`;
            return;
        }

        const nights = calculateNights(bookingData.checkin, bookingData.checkout);
        const roomTotal = nights * selectedItem.price;
        const discount = nights >= 3 ? Math.floor(roomTotal * 0.1) : 0;
        const finalTotal = roomTotal - discount;

        sidebarContainer.innerHTML = `
            <div class="booking-summary">
                <img src="${selectedItem.image}" alt="${selectedItem.name}" class="summary-room-image">
                <h5 class="summary-room-title">${selectedItem.name}</h5>
                <div class="summary-room-meta">
                    <span><i class="fa-solid fa-user"></i> ${selectedItem.capacity} نفر</span>
                    <span><i class="fa-solid fa-maximize"></i> ${selectedItem.size} متر</span>
                </div>
                <div class="summary-divider"></div>
                <div class="summary-item">
                    <span>قیمت هر شب</span>
                    <span>${formatPrice(selectedItem.price)} تومان</span>
                </div>
                <div class="summary-item">
                    <span>تعداد شب</span>
                    <span>${nights} شب</span>
                </div>
                ${discount > 0 ? `
                <div class="summary-item text-danger">
                    <span>تخفیف اقامت بلند</span>
                    <span>-${formatPrice(discount)} تومان</span>
                </div>` : ''}
                <div class="summary-divider"></div>
                <div class="summary-item total">
                    <span>مبلغ قابل پرداخت</span>
                    <span>${formatPrice(finalTotal)} تومان</span>
                </div>
                ${nights === 0 ? '<p class="text-danger small mt-2">لطفاً تاریخ را انتخاب کنید</p>' : ''}
            </div>`;
    }

    function renderForm() {
        if (!selectedItem) {
            // حالت انتخاب دستی (بدون پارامتر room/suite)
            formContainer.innerHTML = `<div class="booking-form-wrapper"><h4 class="mb-4">انتخاب اتاق</h4><div class="room-selection-grid" id="roomSelectionGrid"></div></div>`;
            renderRoomSelection();
            return;
        }

        // فرم چندمرحله‌ای
        formContainer.innerHTML = `
            <div class="booking-form-wrapper">
                <div class="booking-steps" id="bookingSteps">
                    <div class="step-item active" data-step="1">
                        <div class="step-circle">1</div>
                        <span class="step-label">تاریخ و مهمان</span>
                    </div>
                    <div class="step-item" data-step="2">
                        <div class="step-circle">2</div>
                        <span class="step-label">اطلاعات تماس</span>
                    </div>
                    <div class="step-item" data-step="3">
                        <div class="step-circle">3</div>
                        <span class="step-label">تأیید نهایی</span>
                    </div>
                </div>

                <!-- Step 1 -->
                <div class="booking-form-step active" data-step="1">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label">تاریخ ورود</label>
                            <input type="date" class="form-control" id="checkinInput" value="${bookingData.checkin}" min="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">تاریخ خروج</label>
                            <input type="date" class="form-control" id="checkoutInput" value="${bookingData.checkout}" min="${bookingData.checkin || new Date().toISOString().split('T')[0]}">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">تعداد مهمان</label>
                            <select class="form-select" id="guestsSelect">
                                ${Array.from({length: selectedItem.capacity}, (_, i) => i+1).map(n => `<option value="${n}" ${n === bookingData.guests ? 'selected' : ''}>${n} نفر</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>

                <!-- Step 2 -->
                <div class="booking-form-step" data-step="2">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label">نام و نام خانوادگی</label>
                            <input type="text" class="form-control" id="nameInput" value="${bookingData.name}" placeholder="مثال: علی محمدی">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">شماره تماس</label>
                            <input type="tel" class="form-control" id="phoneInput" value="${bookingData.phone}" placeholder="۰۹۱۲۳۴۵۶۷۸۹">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">ایمیل (اختیاری)</label>
                            <input type="email" class="form-control" id="emailInput" value="${bookingData.email}" placeholder="example@mail.com">
                        </div>
                    </div>
                </div>

                <!-- Step 3 -->
                <div class="booking-form-step" data-step="3">
                    <div class="row g-3">
                        <div class="col-12">
                            <label class="form-label">درخواست خاص</label>
                            <textarea class="form-control" id="requestsInput" rows="3" placeholder="مثلاً: تخت اضافه، منظره رو به کوه ...">${bookingData.requests}</textarea>
                        </div>
                    </div>
                </div>

                <!-- Navigation Buttons -->
                <div class="d-flex justify-content-between mt-4" id="stepNavButtons">
                    ${currentStep > 1 ? '<button class="btn btn-prev-step" id="prevStepBtn">مرحله قبل</button>' : '<div></div>'}
                    ${currentStep < TOTAL_STEPS 
                        ? '<button class="btn btn-next-step" id="nextStepBtn">مرحله بعد</button>'
                        : '<button class="btn btn-next-step" id="confirmBookingBtn">تأیید و رزرو</button>'}
                </div>
            </div>`;

        // Event Listeners
        document.getElementById('checkinInput')?.addEventListener('change', function(e) {
            bookingData.checkin = e.target.value;
            document.getElementById('checkoutInput').min = e.target.value;
            updateSidebar();
        });
        document.getElementById('checkoutInput')?.addEventListener('change', function(e) {
            bookingData.checkout = e.target.value;
            updateSidebar();
        });
        document.getElementById('guestsSelect')?.addEventListener('change', function(e) {
            bookingData.guests = parseInt(e.target.value);
        });
        document.getElementById('nameInput')?.addEventListener('input', function(e) { bookingData.name = e.target.value; });
        document.getElementById('phoneInput')?.addEventListener('input', function(e) { bookingData.phone = e.target.value; });
        document.getElementById('emailInput')?.addEventListener('input', function(e) { bookingData.email = e.target.value; });
        document.getElementById('requestsInput')?.addEventListener('input', function(e) { bookingData.requests = e.target.value; });

        document.getElementById('nextStepBtn')?.addEventListener('click', goToNextStep);
        document.getElementById('prevStepBtn')?.addEventListener('click', goToPrevStep);
        document.getElementById('confirmBookingBtn')?.addEventListener('click', submitBooking);
    }

    function goToNextStep() {
        if (currentStep === 1) {
            const checkin = document.getElementById('checkinInput').value;
            const checkout = document.getElementById('checkoutInput').value;
            if (!checkin || !checkout) {
                alert('لطفاً تاریخ ورود و خروج را انتخاب کنید.');
                return;
            }
            if (new Date(checkout) <= new Date(checkin)) {
                alert('تاریخ خروج باید بعد از تاریخ ورود باشد.');
                return;
            }
            bookingData.checkin = checkin;
            bookingData.checkout = checkout;
        } else if (currentStep === 2) {
            const name = document.getElementById('nameInput').value.trim();
            const phone = document.getElementById('phoneInput').value.trim();
            if (!name || !phone) {
                alert('نام و شماره تماس الزامی است.');
                return;
            }
            bookingData.name = name;
            bookingData.phone = phone;
            bookingData.email = document.getElementById('emailInput').value.trim();
        }

        if (currentStep < TOTAL_STEPS) {
            currentStep++;
            updateStepUI();
        }
    }

    function goToPrevStep() {
        if (currentStep > 1) {
            currentStep--;
            updateStepUI();
        }
    }

    function updateStepUI() {
        document.querySelectorAll('.step-item').forEach(item => {
            const step = parseInt(item.dataset.step);
            item.classList.remove('active', 'completed');
            if (step < currentStep) item.classList.add('completed');
            else if (step === currentStep) item.classList.add('active');
        });

        document.querySelectorAll('.booking-form-step').forEach(step => step.classList.remove('active'));
        const activeStep = document.querySelector(`.booking-form-step[data-step="${currentStep}"]`);
        if (activeStep) activeStep.classList.add('active');

        let navHTML = '';
        if (currentStep > 1) navHTML += '<button class="btn btn-prev-step" id="prevStepBtn">مرحله قبل</button>';
        else navHTML += '<div></div>';
        if (currentStep < TOTAL_STEPS) navHTML += '<button class="btn btn-next-step" id="nextStepBtn">مرحله بعد</button>';
        else navHTML += '<button class="btn btn-next-step" id="confirmBookingBtn">تأیید و رزرو</button>';
        document.getElementById('stepNavButtons').innerHTML = navHTML;

        document.getElementById('nextStepBtn')?.addEventListener('click', goToNextStep);
        document.getElementById('prevStepBtn')?.addEventListener('click', goToPrevStep);
        document.getElementById('confirmBookingBtn')?.addEventListener('click', submitBooking);

        updateSidebar();
    }

    function updateSidebar() {
        if (selectedItem) renderSidebar();
    }

    function submitBooking() {
        const modal = new bootstrap.Modal(document.getElementById('successModal'));
        modal.show();
        document.getElementById('successModal').addEventListener('hidden.bs.modal', () => {
            window.location.href = 'index.html';
        });
    }

    // انتخاب دستی (فقط اتاق‌ها) در صورت عدم وجود پارامتر
    function renderRoomSelection() {
        const rooms = window.PardisRoomsData || [];
        const grid = document.getElementById('roomSelectionGrid');
        if (!grid) return;
        grid.innerHTML = rooms.map(room => `
            <div class="room-selection-item" data-room-id="${room.id}">
                <h6>${room.name}</h6>
                <small class="text-muted">از ${formatPrice(room.price)} تومان / شب</small>
            </div>
        `).join('');

        grid.querySelectorAll('.room-selection-item').forEach(item => {
            item.addEventListener('click', function() {
                grid.querySelectorAll('.room-selection-item').forEach(el => el.classList.remove('selected'));
                this.classList.add('selected');
                const id = this.dataset.roomId;
                selectedItem = getItemById(id, 'room');
                bookingData.itemId = parseInt(id) || id;
                bookingData.itemType = 'room';
                breadcrumbRoomLink.href = `room-detail.html?id=${id}`;
                renderForm();
                renderSidebar();
            });
        });
    }

    function init() {
        // اولویت: room > suite > هیچکدام
        if (roomId) {
            selectedItem = getItemById(roomId, 'room');
            if (selectedItem) {
                bookingData.itemId = roomId;
                bookingData.itemType = 'room';
                bookingData.guests = Math.min(2, selectedItem.capacity);
                breadcrumbRoomLink.href = `room-detail.html?id=${roomId}`;
            }
        } else if (suiteId) {
            selectedItem = getItemById(suiteId, 'suite');
            if (selectedItem) {
                bookingData.itemId = suiteId;
                bookingData.itemType = 'suite';
                bookingData.guests = Math.min(2, selectedItem.capacity);
                // لینک breadcrumb برای سوئیت (می‌توانید به صفحه جزئیات سوئیت یا همان suites.html بدهید)
                breadcrumbRoomLink.href = 'suites.html';
            }
        }

        renderForm();
        renderSidebar();

        if (selectedItem && !bookingData.checkin) {
            bookingData.checkin = new Date().toISOString().split('T')[0];
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            bookingData.checkout = tomorrow.toISOString().split('T')[0];
            setTimeout(() => {
                const ci = document.getElementById('checkinInput');
                const co = document.getElementById('checkoutInput');
                if (ci) ci.value = bookingData.checkin;
                if (co) co.value = bookingData.checkout;
                updateSidebar();
            }, 100);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();