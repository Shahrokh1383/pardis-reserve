/**
 * auth.js - اسکریپت‌های احراز هویت (نسخه ریسپانسیو با پنل ثابت در موبایل)
 * پردیس رزرو - Pardis Reserve
 */
(function() {
    'use strict';

    // ======== ابزارهای عمومی ========

    function initPasswordToggles() {
        document.querySelectorAll('.toggle-password-btn').forEach(button => {
            button.addEventListener('click', function() {
                const inputGroup = this.closest('.input-icon-group');
                const input = inputGroup.querySelector('input');
                const icon = this.querySelector('i');
                
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                }
            });
        });
    }

    function checkPasswordStrength(password) {
        let score = 0;
        if (password.length >= 8) score++;
        if (password.match(/[A-Z]/)) score++;
        if (password.match(/[a-z]/)) score++;
        if (password.match(/[0-9]/)) score++;
        if (password.match(/[^A-Za-z0-9]/)) score++;

        if (score <= 2) return 'weak';
        if (score === 3) return 'fair';
        if (score === 4) return 'good';
        return 'strong';
    }

    function getStrengthText(level) {
        switch(level) {
            case 'weak': return 'ضعیف';
            case 'fair': return 'متوسط';
            case 'good': return 'خوب';
            case 'strong': return 'قوی';
            default: return '';
        }
    }

    function updateStrengthMeter(inputElement, meterElement) {
        if (!meterElement) return;
        const password = inputElement.value;
        if (password.length === 0) {
            meterElement.style.display = 'none';
            return;
        }
        meterElement.style.display = 'block';
        const level = checkPasswordStrength(password);
        const bar = meterElement.querySelector('.strength-bar');
        const text = meterElement.querySelector('.strength-text');
        meterElement.classList.remove('strength-weak', 'strength-fair', 'strength-good', 'strength-strong');
        meterElement.classList.add(`strength-${level}`);
        text.textContent = `قدرت رمز: ${getStrengthText(level)}`;
    }

    function initPasswordStrength() {
        const signupPassword = document.getElementById('signupPassword');
        const strengthMeter = document.getElementById('strengthMeter');
        if (signupPassword && strengthMeter) {
            signupPassword.addEventListener('input', () => updateStrengthMeter(signupPassword, strengthMeter));
        }
        const newPassword = document.getElementById('newPassword');
        const resetStrengthMeter = document.getElementById('resetStrengthMeter');
        if (newPassword && resetStrengthMeter) {
            newPassword.addEventListener('input', () => updateStrengthMeter(newPassword, resetStrengthMeter));
        }
    }

    // ======== مدیریت فرم‌ها ========
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            if (!email || !password) {
                alert('لطفاً همه فیلدها را تکمیل کنید.');
                return;
            }
            alert('ورود موفقیت‌آمیز! (در نسخه واقعی به داشبورد هدایت می‌شوید)');
        });
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('signupPassword').value;
            const confirm = document.getElementById('signupConfirmPassword').value;
            if (password !== confirm) {
                alert('رمز عبور و تکرار آن یکسان نیستند.');
                return;
            }
            alert('ثبت‌نام با موفقیت انجام شد. (در نسخه واقعی به حساب کاربری هدایت می‌شوید)');
        });
    }

    // ======== منطق ریسپانسیو و جابه‌جایی پنل‌ها ========
    const splitContainer = document.getElementById('splitContainer');
    if (splitContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const initialMode = urlParams.get('mode') === 'signup' ? 'signup' : 'login';

        const formPanel = document.getElementById('formPanel');
        const infoPanel = document.getElementById('infoPanel');

        // چهار محتوای اصلی
        const loginFormContent = document.getElementById('loginFormContent');
        const signupWelcomeContent = document.getElementById('signupWelcomeContent');
        const loginWelcomeContent = document.getElementById('loginWelcomeContent');
        const signupFormContent = document.getElementById('signupFormContent');

        // رفرنس‌های والد اصلی برای بازگردانی در دسکتاپ
        const originalFormPanelWrapper = formPanel.querySelector('.panel-content-wrapper');
        const originalInfoPanelWrapper = infoPanel.querySelector('.panel-content-wrapper');

        let currentMode = initialMode;
        let isMobile = false; // وضعیت فعلی

        // ----- توابع کمکی -----

        function swapPanelStyles(mode) {
            if (mode === 'login') {
                formPanel.classList.add('bg-white', 'border-left-separator');
                formPanel.classList.remove('bg-transparent', 'border-right-separator');
                infoPanel.classList.add('bg-transparent');
                infoPanel.classList.remove('bg-white', 'border-left-separator', 'border-right-separator');
            } else { // signup
                infoPanel.classList.add('bg-white', 'border-right-separator');
                infoPanel.classList.remove('bg-transparent', 'border-left-separator');
                formPanel.classList.add('bg-transparent');
                formPanel.classList.remove('bg-white', 'border-left-separator', 'border-right-separator');
            }
        }

        // انیمیشن مخصوص دسکتاپ
        function animateSwap(outElement, inElement) {
            outElement.classList.add('animate-out-left');
            inElement.classList.add('animate-in-right');
            inElement.classList.add('active');

            const onTransitionEnd = function(e) {
                if (e.target !== outElement && e.target !== inElement) return;
                outElement.classList.remove('active', 'animate-out-left');
                inElement.classList.remove('animate-in-right');
                outElement.removeEventListener('transitionend', onTransitionEnd);
                inElement.removeEventListener('transitionend', onTransitionEnd);
                outElement.classList.remove('active');
                inElement.classList.add('active');
            };

            outElement.addEventListener('transitionend', onTransitionEnd);
            inElement.addEventListener('transitionend', onTransitionEnd);
        }

        // تنظیم محتوا برای دسکتاپ (حالت فعلی)
        function setModeDesktop(mode, animate) {
            const formPanelContents = [loginFormContent, signupWelcomeContent];
            const infoPanelContents = [loginWelcomeContent, signupFormContent];

            swapPanelStyles(mode);

            if (!animate) {
                formPanelContents.forEach(c => c.classList.remove('active'));
                infoPanelContents.forEach(c => c.classList.remove('active'));

                if (mode === 'login') {
                    loginFormContent.classList.add('active');
                    loginWelcomeContent.classList.add('active');
                } else {
                    signupWelcomeContent.classList.add('active');
                    signupFormContent.classList.add('active');
                }
            } else {
                const currentForm = mode === 'login' ? signupWelcomeContent : loginFormContent;
                const currentInfo = mode === 'login' ? signupFormContent : loginWelcomeContent;
                const nextForm = mode === 'login' ? loginFormContent : signupWelcomeContent;
                const nextInfo = mode === 'login' ? loginWelcomeContent : signupFormContent;

                animateSwap(currentForm, nextForm);
                animateSwap(currentInfo, nextInfo);
            }
        }

        // تنظیم محتوا برای موبایل (پنل‌ها ثابت)
        function setModeMobile(mode, animate) {
            // در موبایل انیمیشن ساده (فقط toggle) استفاده می‌کنیم
            // همه محتواها را غیرفعال می‌کنیم
            [loginFormContent, signupFormContent, loginWelcomeContent, signupWelcomeContent].forEach(c => c.classList.remove('active', 'animate-out-left', 'animate-in-right'));

            if (mode === 'login') {
                loginWelcomeContent.classList.add('active');
                loginFormContent.classList.add('active');
            } else { // signup
                signupWelcomeContent.classList.add('active');
                signupFormContent.classList.add('active');
            }
        }

        // بازآرایی DOM برای موبایل یا دسکتاپ
        function applyResponsiveLayout() {
            const mobile = window.matchMedia('(max-width: 768px)').matches;
            if (mobile === isMobile) return; // تغییری نکرده

            if (mobile) {
                // رفتن به حالت موبایل: انتقال المان‌ها
                // پنل اطلاعات (بالا) باید پیام‌ها را داشته باشد
                if (signupWelcomeContent.parentElement !== originalInfoPanelWrapper) {
                    originalInfoPanelWrapper.appendChild(signupWelcomeContent);
                }
                // پنل فرم (پایین) باید فرم‌ها را داشته باشد
                if (signupFormContent.parentElement !== originalFormPanelWrapper) {
                    originalFormPanelWrapper.appendChild(signupFormContent);
                }
            } else {
                // بازگشت به دسکتاپ: برگرداندن المان‌ها به جای اولیه
                if (signupFormContent.parentElement !== originalInfoPanelWrapper) {
                    originalInfoPanelWrapper.appendChild(signupFormContent);
                }
                if (signupWelcomeContent.parentElement !== originalFormPanelWrapper) {
                    originalFormPanelWrapper.appendChild(signupWelcomeContent);
                }
            }

            isMobile = mobile;
            // بعد از تغییر چیدمان، حالت را دوباره تنظیم کن (بدون انیمیشن)
            if (mobile) {
                setModeMobile(currentMode, false);
            } else {
                setModeDesktop(currentMode, false);
            }
        }

        // تابع اصلی setMode
        function setMode(mode, animate = false) {
            if (mode === currentMode) return;
            currentMode = mode;

            if (isMobile) {
                setModeMobile(mode, animate);
            } else {
                setModeDesktop(mode, animate);
            }
        }

        // ----- راه‌اندازی اولیه -----
        // اول چیدمان را تنظیم کن
        const initialMobile = window.matchMedia('(max-width: 768px)').matches;
        if (initialMobile) {
            // انتقال فوری
            if (signupWelcomeContent.parentElement !== originalInfoPanelWrapper) {
                originalInfoPanelWrapper.appendChild(signupWelcomeContent);
            }
            if (signupFormContent.parentElement !== originalFormPanelWrapper) {
                originalFormPanelWrapper.appendChild(signupFormContent);
            }
            isMobile = true;
            setModeMobile(initialMode, false);
        } else {
            isMobile = false;
            setModeDesktop(initialMode, false);
        }

        // پایش تغییر اندازه صفحه
        window.addEventListener('resize', () => {
            applyResponsiveLayout();
        });

        // اتصال دکمه‌های تعویض
        document.getElementById('goToSignupBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            setMode('signup', true);
        });
        document.getElementById('goToSignupFormBtn')?.addEventListener('click', () => {
            setMode('signup', true);
        });
        document.getElementById('goToLoginBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            setMode('login', true);
        });
        document.getElementById('goToLoginFormBtn')?.addEventListener('click', () => {
            setMode('login', true);
        });
    }

    // ======== اجرای اولیه ابزارها ========
    initPasswordToggles();
    initPasswordStrength();

})();