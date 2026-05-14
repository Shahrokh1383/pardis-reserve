/**
 * contact.js - اسکریپت‌های صفحه تماس با ما
 * پردیس رزرو - Pardis Reserve
 */

(function() {
    'use strict';

    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccessMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // اعتبارسنجی ساده
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('لطفاً فیلدهای ضروری را تکمیل کنید.');
                return;
            }

            // شبیه‌سازی ارسال (در پروژه واقعی fetch/AJAX انجام می‌شود)
            contactForm.style.display = 'none';
            successMessage.classList.remove('d-none');

            // بازنشانی فرم بعد از ۵ ثانیه (در صورت نیاز)
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                successMessage.classList.add('d-none');
            }, 6000);
        });
    }
})();