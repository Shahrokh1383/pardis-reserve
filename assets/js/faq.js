/**
 * faq.js - اسکریپت‌های صفحه سوالات متداول
 * پردیس رزرو - Pardis Reserve
 */

(function() {
    'use strict';

    // داده‌های سوالات (هر سوال دارای سوال، پاسخ و دسته‌بندی)
    const faqData = [
        { question: "چگونه می‌توانم اتاق رزرو کنم؟", answer: "از طریق وب‌سایت، اپلیکیشن یا تماس با پذیرش می‌توانید اتاق مورد نظر را انتخاب و رزرو کنید. پرداخت آنلاین یا در محل امکان‌پذیر است.", category: "رزرو" },
        { question: "آیا امکان رزرو تلفنی وجود دارد؟", answer: "بله، می‌توانید با شماره ۰۲۱-۱۲۳۴۵۶۷۸ تماس گرفته و رزرو خود را انجام دهید.", category: "رزرو" },
        { question: "چند روز قبل باید رزرو کنم؟", answer: "حداقل ۲۴ ساعت قبل از تاریخ ورود، اما برای تاریخ‌های شلوغ پیشنهاد می‌کنیم زودتر اقدام کنید.", category: "رزرو" },
        { question: "روش‌های پرداخت کدامند؟", answer: "پرداخت آنلاین از طریق درگاه بانکی و پرداخت در محل با کارتخوان یا پول نقد.", category: "پرداخت" },
        { question: "آیا مبلغ رزرو قابل استرداد است؟", answer: "بسته به زمان لغو، تا ۴۸ ساعت قبل ۱۰۰٪، ۴۸ تا ۲۴ ساعت ۵۰٪ و بعد از آن غیرقابل استرداد.", category: "پرداخت" },
        { question: "آیا می‌توانم هزینه را در محل پرداخت کنم؟", answer: "بله، برخی اتاق‌ها گزینه «پرداخت در هتل» دارند که هنگام رزرو قابل انتخاب است.", category: "پرداخت" },
        { question: "ساعت ورود و خروج چه زمانی است؟", answer: "ورود از ۱۴:۰۰ و خروج تا ۱۲:۰۰. ورود زودتر یا خروج دیرتر با هماهنگی و هزینه اضافه ممکن است.", category: "اقامت" },
        { question: "آیا تخت اضافه برای کودک ارائه می‌دهید؟", answer: "بله، با درخواست قبلی تخت اضافه یا کاناپه تخت‌شو با هزینه اندک فراهم می‌شود.", category: "اقامت" },
        { question: "آیا حیوانات خانگی پذیرفته می‌شوند؟", answer: "فقط در سوئیت‌های ویژه و با اطلاع قبلی، با رعایت شرایط خاص.", category: "اقامت" },
        { question: "آیا اینترنت رایگان دارید؟", answer: "بله، وای‌فای پرسرعت در تمام اتاق‌ها و فضاهای عمومی به صورت رایگان در دسترس است.", category: "خدمات" },
        { question: "آیا ترانسفر فرودگاهی دارید؟", answer: "بله، با رزرو قبلی، خودروی تشریفاتی به فرودگاه اعزام می‌شود.", category: "خدمات" },
        { question: "صبحانه شامل رزرو می‌شود؟", answer: "بستگی به نوع اتاق دارد. معمولاً اتاق‌های دلوکس و بالاتر شامل صبحانه بوفه هستند.", category: "خدمات" }
    ];

    const container = document.getElementById('faqAccordionContainer');
    const searchInput = document.getElementById('faqSearchInput');
    const categoryBtns = document.querySelectorAll('.btn-category');
    const noResult = document.getElementById('noFaqResult');

    let currentCategory = 'all';
    let currentSearch = '';

    // فیلتر و نمایش سوالات
    function renderFAQs() {
        let filtered = faqData;

        if (currentCategory !== 'all') {
            filtered = filtered.filter(f => f.category === currentCategory);
        }
        if (currentSearch.trim()) {
            const query = currentSearch.trim().toLowerCase();
            filtered = filtered.filter(f => 
                f.question.toLowerCase().includes(query) || 
                f.answer.toLowerCase().includes(query)
            );
        }

        if (filtered.length === 0) {
            container.innerHTML = '';
            noResult.classList.remove('d-none');
            return;
        }

        noResult.classList.add('d-none');
        let html = '';
        filtered.forEach((faq, index) => {
            html += `
                <div class="faq-item">
                    <button class="faq-question" type="button" data-bs-toggle="collapse" aria-expanded="false">
                        <span>${faq.question}</span>
                        <i class="fa-solid fa-chevron-down"></i>
                    </button>
                    <div class="faq-answer">
                        <p>${faq.answer}</p>
                    </div>
                </div>
            `;
        });
        container.innerHTML = html;

        // اتصال event listener به دکمه‌های جدید (بدون Bootstrap JS، دستی)
        container.querySelectorAll('.faq-question').forEach(btn => {
            btn.addEventListener('click', function() {
                const answer = this.nextElementSibling;
                const icon = this.querySelector('i');
                const isOpen = answer.classList.contains('show');
                
                // بستن همه
                container.querySelectorAll('.faq-answer.show').forEach(openAnswer => {
                    if (openAnswer !== answer) {
                        openAnswer.classList.remove('show');
                        const prevBtn = openAnswer.previousElementSibling;
                        prevBtn.setAttribute('aria-expanded', 'false');
                        prevBtn.querySelector('i').style.transform = '';
                    }
                });

                // باز/بسته کردن فعلی
                if (!isOpen) {
                    answer.classList.add('show');
                    btn.setAttribute('aria-expanded', 'true');
                    icon.style.transform = 'rotate(180deg)';
                } else {
                    answer.classList.remove('show');
                    btn.setAttribute('aria-expanded', 'false');
                    icon.style.transform = '';
                }
            });
        });
    }

    // Event listeners
    searchInput.addEventListener('input', function() {
        currentSearch = this.value;
        renderFAQs();
    });

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-filter');
            renderFAQs();
        });
    });

    // اولین بارگذاری
    renderFAQs();

})();