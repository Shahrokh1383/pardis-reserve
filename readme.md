```markdown
# 🏨 Pardis Reserve – Hotel Reservation Prototype

**Pardis Reserve** is a front-end prototype of a modern hotel booking platform designed for **Pardis Hotel**.  
This prototype demonstrates the core user flows, page layouts, and interactive components that will be fully implemented in the upcoming production version.

> ⚠️ **Important:** This repository contains a **static HTML/CSS/JS prototype only**.  
> The production-grade application is being rebuilt with **Laravel** as the backend and **Next.js** as the frontend.

---

## 📸 Live Preview / Quick Start

To explore the prototype locally, clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/Shahrokh1383/pardis-reserve.git
cd pardis-reserve
start index.html   # or simply double-click index.html
```

No build tools, servers, or dependencies required – it's pure static web.

---

## 🧩 Project Overview

| Section          | Detail                                     |
|------------------|--------------------------------------------|
| **Project Type** | Static prototype (HTML, CSS, Vanilla JS)   |
| **Purpose**      | UI/UX demonstration & stakeholder review   |
| **Target**       | Pardis Hotel reservation system            |
| **Status**       | Prototype – **production version in progress** |

---

## ✨ Features (Prototype Scope)

- 🏠 **Landing Page** – Hero section, room highlights, and call-to-action.
- 🛏️ **Rooms & Suites** – Browsing, filtering, and detail views.
- 📅 **Booking Flow** – Date selection, guest details, and confirmation mockup.
- 🔐 **Authentication UI** – Login, registration, forgot/reset password screens.
- 📋 **User Dashboard** – Mockup of user profile and booking history.
- 📝 **Submit Review** – Review form.
- 📄 **Informational Pages** – About, Contact, Facilities, FAQ, Terms & Conditions.
- 📱 **Responsive Design** – Optimised for desktop and mobile.

---

## 🗂️ Project Structure

```
pardis-reserve/
├── index.html                # Home page
├── rooms.html                # Room listing
├── room-detail.html          # Single room view
├── suites.html               # Suite listing
├── suite-detail.html         # Single suite view
├── booking.html              # Reservation steps
├── auth.html                 # Login / Register
├── forgotpassword.html       # Password recovery
├── resetpassword.html        # New password form
├── dashboard.html            # User dashboard
├── about.html                # About the hotel
├── contact.html              # Contact form & info
├── facilities.html           # Hotel amenities
├── faq.html                  # Frequently Asked Questions
├── terms.html                # Terms & Conditions
├── submit-review.html        # Guest review form
├── assets/
│   ├── css/                  # Page-specific stylesheets
│   ├── js/                   # Page-specific scripts
│   └── img/                  # Images & assets
└── README.md
```

Each HTML file is self-contained and links to its corresponding CSS/JS files inside `assets/`.

---

## 🔮 Roadmap – From Prototype to Production

The current prototype serves as a visual blueprint for the real system.  
The future architecture will be:

| Layer        | Technology                |
|--------------|---------------------------|
| **Frontend** | Next.js (React)           |
| **Backend**  | Laravel (REST API)        |
| **Database** | MySQL / PostgreSQL        |
| **Auth**     | Laravel Sanctum / JWT     |

The final product will include:

- Real-time room availability & pricing.
- Secure online payments.
- Admin dashboard for hotel management.
- SEO-optimised public pages with SSR.

---

## 🛠️ How to Use This Prototype

1. **Clone** the repository using the command above.
2. **Open** any `.html` file directly in your browser (Google Chrome, Firefox, etc.).
3. Navigate through the pages using the on-screen links.
4. Use the prototype to review user flows and provide feedback before the Laravel + Next.js implementation begins.

> Because this is a static prototype, forms and interactive elements may not persist data – they demonstrate the intended behaviour only.

---

## 🤝 Contribution & Feedback

This prototype is currently for demonstration and internal review.  
If you have suggestions or want to report a UI issue, feel free to open an issue on the [GitHub repository](https://github.com/Shahrokh1383/pardis-reserve).

---

```markdown
# 🏨 پردیس رزرو – پروتوتایپ سامانه رزرواسیون هتل

**پردیس رزرو** یک پروتوتایپ فرانت‌اند از سکوی رزرواسیون مدرن برای **هتل پردیس** است.  
این پروتوتایپ جریان‌های اصلی کاربری، چیدمان صفحات و اجزای تعاملی را به نمایش می‌گذارد که در نسخه‌ی نهایی تولیدی به طور کامل پیاده‌سازی خواهند شد.

> ⚠️ **توجه مهم:** این مخزن **فقط شامل یک پروتوتایپ استاتیک HTML/CSS/JS** می‌باشد.  
> نسخه‌ی اصلی و حرفه‌ای پروژه با **Laravel** در سمت بک‌اند و **Next.js** در سمت فرانت‌اند در حال بازسازی است.

---

## 📸 پیش‌نمایش زنده / راه‌اندازی سریع

برای مشاهده‌ی پروتوتایپ به صورت محلی، مخزن را کلون کرده و فایل `index.html` را در مرورگر خود باز کنید:

```bash
git clone https://github.com/Shahrokh1383/pardis-reserve.git
cd pardis-reserve
start index.html   # یا به سادگی روی فایل index.html دابل کلیک کنید
```

هیچ ابزار ساخت (build tools)، سرور یا وابستگی خاصی نیاز نیست – کاملاً استاتیک است.

---

## 🧩 نمای کلی پروژه

| بخش               | جزئیات                                       |
|-------------------|----------------------------------------------|
| **نوع پروژه**     | پروتوتایپ استاتیک (HTML، CSS، JavaScript خالص)|
| **هدف**           | نمایش رابط و تجربه کاربری و بازبینی ذی‌نفعان   |
| **پروژه برای**    | سامانه رزرواسیون هتل پردیس                    |
| **وضعیت**         | پروتوتایپ – **نسخه‌ی اصلی در دست پیاده‌سازی**   |

---

## ✨ ویژگی‌ها (در محدوده‌ی پروتوتایپ)

- 🏠 **صفحه اصلی** – بخش اصلی، معرفی اتاق‌ها و فراخوان به اقدام (CTA).
- 🛏️ **اتاق‌ها و سوئیت‌ها** – مرور، فیلتر و نمایش جزئیات.
- 📅 **فرایند رزرو** – انتخاب تاریخ، اطلاعات مهمان و شبیه‌سازی تأیید نهایی.
- 🔐 **رابط احراز هویت** – صفحات ورود، ثبت‌نام، فراموشی و بازنشانی رمز عبور.
- 📋 **داشبورد کاربری** – شبیه‌سازی پروفایل کاربر و تاریخچه‌ی رزروها.
- 📝 **ثبت دیدگاه** – فرم ارسال نظر.
- 📄 **صفحات اطلاع‌رسانی** – درباره‌ی ما، تماس، امکانات، سؤالات متداول، قوانین و مقررات.
- 📱 **طراحی واکنش‌گرا** – بهینه‌سازی شده برای دسکتاپ و موبایل.

---

## 🗂️ ساختار پروژه

```
pardis-reserve/
├── index.html                # صفحه اصلی
├── rooms.html                # لیست اتاق‌ها
├── room-detail.html          # جزئیات یک اتاق
├── suites.html               # لیست سوئیت‌ها
├── suite-detail.html         # جزئیات یک سوئیت
├── booking.html              # مراحل رزرو
├── auth.html                 # ورود / ثبت‌نام
├── forgotpassword.html       # بازیابی رمز عبور
├── resetpassword.html        # فرم رمز عبور جدید
├── dashboard.html            # داشبورد کاربر
├── about.html                # درباره‌ی هتل
├── contact.html              # فرم تماس و اطلاعات
├── facilities.html           # امکانات هتل
├── faq.html                  # سؤالات متداول
├── terms.html                # قوانین و مقررات
├── submit-review.html        # فرم ثبت نظر مهمان
├── assets/
│   ├── css/                  # فایل‌های استایل هر صفحه
│   ├── js/                   # اسکریپت‌های اختصاصی هر صفحه
│   └── img/                  # تصاویر و منابع
└── README.md
```

هر فایل HTML مستقل بوده و به فایل‌های CSS و JS مربوط به خود در پوشه‌ی `assets/` متصل است.

---

## 🔮 نقشه راه – از پروتوتایپ تا محصول نهایی

پروتوتایپ کنونی به عنوان طرح بصری (Blueprint) برای سیستم واقعی عمل می‌کند.  
معماری نسخه‌ی آینده به صورت زیر خواهد بود:

| لایه           | فناوری                     |
|----------------|----------------------------|
| **فرانت‌اند**  | Next.js (React)            |
| **بک‌اند**     | Laravel (REST API)         |
| **پایگاه داده**| MySQL / PostgreSQL         |
| **احراز هویت** | Laravel Sanctum / JWT      |

محصول نهایی شامل موارد زیر خواهد بود:

- موجودیت و قیمت‌گذاری لحظه‌ای اتاق‌ها.
- پرداخت آنلاین امن.
- پنل مدیریت برای مدیریت هتل.
- صفحات عمومی بهینه‌سازی شده برای موتورهای جستجو با SSR.

---

## 🛠️ نحوه استفاده از این پروتوتایپ

1. **مخزن را کلون کنید** با استفاده از دستور بالا.
2. هر فایل با پسوند `html.` را مستقیماً در مرورگر خود (Google Chrome، Firefox و غیره) باز کنید.
3. با استفاده از لینک‌های روی صفحه میان بخش‌های مختلف جابجا شوید.
4. از پروتوتایپ برای مرور جریان‌های کاربری و ارائه‌ی بازخورد پیش از شروع پیاده‌سازی با Laravel و Next.js استفاده کنید.

> از آنجا که این یک پروتوتایپ استاتیک است، فرم‌ها و بخش‌های تعاملی داده‌ای را ذخیره نمی‌کنند – صرفاً رفتار مورد نظر را نمایش می‌دهند.

---

## 🤝 مشارکت و بازخورد

این پروتوتایپ در حال حاضر برای نمایش و بازبینی داخلی ارائه شده است.  
چنانچه پیشنهادی دارید یا مشکلی در رابط کاربری مشاهده می‌کنید، می‌توانید از طریق بخش Issues در [مخزن گیت‌هاب](https://github.com/Shahrokh1383/pardis-reserve) آن را ثبت کنید.

---