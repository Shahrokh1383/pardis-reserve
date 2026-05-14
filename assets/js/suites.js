/**
 * suites.js - اسکریپت‌های صفحه سوئیت‌ها
 * پردیس رزرو - Pardis Reserve
 */
(function() {
    'use strict';

    const suitesData = [
        { id:1, name:'سوئیت جونیور', type:'junior', capacity:2, size:65, price:3800000, rating:4.7, image:'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070', description:'سوئیت جونیور با طراحی مدرن، تراس اختصاصی و چشم‌انداز شهر.', badges:[], amenities:['jacuzzi','minibar','balcony','butler'] },
        { id:2, name:'سوئیت رویال', type:'royal', capacity:4, size:90, price:5800000, rating:4.9, image:'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070', description:'سوئیت رویال با دو اتاق خواب، سالن پذیرایی، جکوزی و باتلر.', badges:['vip'], amenities:['jacuzzi','minibar','butler','balcony','fireplace'] },
        { id:3, name:'سوئیت پرزیدنتال', type:'presidential', capacity:4, size:120, price:8500000, rating:5.0, image:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075', description:'بالاترین سطح اقامت با تراس بزرگ، شومینه و سرویس VIP.', badges:['vip'], amenities:['jacuzzi','minibar','butler','fireplace','balcony'] },
        { id:4, name:'سوئیت پانوراما', type:'royal', capacity:3, size:80, price:5200000, rating:4.8, image:'https://images.unsplash.com/photo-1580493529758-a9b7d9c6b9b2?q=80&w=2070', description:'چشم‌انداز ۱۸۰ درجه به کوهستان، تراس بزرگ و حمام مرمر.', badges:[], amenities:['jacuzzi','balcony','minibar'] },
        { id:5, name:'سوئیت خانوادگی', type:'junior', capacity:4, size:70, price:4100000, rating:4.6, image:'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070', description:'فضای بزرگ برای خانواده با آشپزخانه کوچک و اتاق بازی.', badges:[], amenities:['minibar','balcony','butler'] },
        { id:6, name:'سوئیت رویال دوبلکس', type:'royal', capacity:2, size:95, price:6200000, rating:4.8, image:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070', description:'دو طبقه مجزا با پلکان داخلی، مناسب ماه عسل.', badges:['vip'], amenities:['jacuzzi','fireplace','butler'] },
        { id:7, name:'سوئیت تجاری', type:'junior', capacity:2, size:55, price:3400000, rating:4.5, image:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070', description:'میز کار اختصاصی، اینترنت پرسرعت و فضای جلسات.', badges:[], amenities:['minibar','butler'] },
        { id:8, name:'سوئیت اسپا', type:'royal', capacity:2, size:85, price:7000000, rating:4.9, image:'https://images.unsplash.com/photo-1596178060671-7a5a8a2b0f0e?q=80&w=1974', description:'جکوزی خصوصی، اتاق ماساژ و دسترسی مستقیم به اسپا.', badges:['vip'], amenities:['jacuzzi','butler','fireplace'] }
    ];

    // همیشه داده‌ها را در دسترس booking.js قرار بده، حتی در صفحات دیگر
    window.PardisSuitesData = suitesData;

    // فقط اگر در صفحه‌ی suites.html باشیم، عملیات رندر و فیلتر را انجام بده
    const grid = document.getElementById('suitesGrid');
    if (!grid) return;   // در صفحات دیگر کاری نداریم

    const pagWrap = document.getElementById('paginationWrapper');
    const resultSpan = document.getElementById('resultCount');
    const noRes = document.getElementById('noResults');
    const sortBy = document.getElementById('sortBy');
    const filterType = document.getElementById('filterType');
    const filterCapacity = document.getElementById('filterCapacity');
    const filterPriceMin = document.getElementById('filterPriceMin');
    const filterPriceMax = document.getElementById('filterPriceMax');
    const amenityChecks = document.querySelectorAll('#amenitiesCheckboxes input');
    const clearBtn = document.getElementById('clearFiltersBtn');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const toggleBtn = document.getElementById('filterToggleBtn');
    const filterBody = document.getElementById('filterBarBody');

    const PER_PAGE = 6;
    let currentPage = 1;
    let filtered = [...suitesData];

    function formatPrice(p) { return p.toString().replace(/\B(?=(\d{3})+(?!\d))/g,','); }

    function getSelectedAmenities() {
        const sel = []; amenityChecks.forEach(cb => { if(cb.checked) sel.push(cb.value); }); return sel;
    }

    function applyFilters() {
        const type = filterType.value, capacity = filterCapacity.value;
        const minP = parseInt(filterPriceMin.value)||0, maxP = parseInt(filterPriceMax.value)||Infinity;
        const selAmen = getSelectedAmenities();
        filtered = suitesData.filter(s => {
            if(type!=='all' && s.type!==type) return false;
            if(capacity!=='all' && s.capacity<parseInt(capacity)) return false;
            if(s.price<minP || s.price>maxP) return false;
            if(selAmen.length && !selAmen.every(a=>s.amenities.includes(a))) return false;
            return true;
        });
        const sort = sortBy.value;
        if(sort==='price-asc') filtered.sort((a,b)=>a.price-b.price);
        else if(sort==='price-desc') filtered.sort((a,b)=>b.price-a.price);
        else filtered.sort((a,b)=>a.id-b.id);
        currentPage=1; render();
    }

    function createSuiteCard(s) {
        const badgeHtml = s.badges.map(b=>`<span class="suite-badge ${b==='vip'?'suite-badge-vip':''}">${b==='vip'?'VIP':'ویژه'}</span>`).join('');
        const amenIcons = { jacuzzi:'<i class="fa-solid fa-hot-tub-person"></i> جکوزی', butler:'<i class="fa-solid fa-bell-concierge"></i> باتلر', balcony:'<i class="fa-solid fa-sun"></i> بالکن', minibar:'<i class="fa-solid fa-glass-water"></i> مینی‌بار', fireplace:'<i class="fa-solid fa-fire"></i> شومینه' };
        const amenHtml = s.amenities.slice(0,4).map(a=>`<span>${amenIcons[a]||a}</span>`).join('');
        const stars = Array(Math.floor(s.rating)).fill('<i class="fa-solid fa-star text-warning"></i>').join('');
        return `
            <div class="suite-card">
                <div class="suite-image-wrapper">
                    <img class="lazy-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" data-src="${s.image}" alt="${s.name}">
                    ${badgeHtml}
                </div>
                <div class="suite-card-body">
                    <div class="suite-meta"><span><i class="fa-solid fa-user"></i> ${s.capacity} نفر</span><span><i class="fa-solid fa-maximize"></i> ${s.size} متر</span></div>
                    <h3 class="suite-name">${s.name}</h3>
                    <p class="suite-desc">${s.description}</p>
                    <div class="suite-amenities">${amenHtml}</div>
                    <div class="suite-footer">
                        <div class="suite-price">
                            <div class="suite-rating">
                                ${stars}
                                <small>${s.rating}</small>
                            </div>
                            <span class="price-value">${formatPrice(s.price)}</span>
                            <span class="price-unit">تومان / شب</span>
                        </div>
                        <div class="suite-buttons">
                            <a href="suite-detail.html?id=${s.id}" class="btn-suite-detail">
                                <i class="fa-solid fa-circle-info"></i> جزئیات
                            </a>
                            <a href="booking.html?suite=${s.id}" class="btn-suite-book">
                                <i class="fa-solid fa-cart-shopping"></i> رزرو
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    function render() {
        resultSpan.textContent = filtered.length;
        if(!filtered.length) { grid.innerHTML=''; pagWrap.innerHTML=''; noRes.classList.remove('d-none'); return; }
        noRes.classList.add('d-none');
        const totalPages = Math.ceil(filtered.length/PER_PAGE);
        if(currentPage>totalPages) currentPage=totalPages;
        const start = (currentPage-1)*PER_PAGE;
        const paginated = filtered.slice(start, start+PER_PAGE);
        grid.innerHTML = paginated.map(createSuiteCard).join('');
        // lazy load
        grid.querySelectorAll('.lazy-image').forEach(img=>{ img.src=img.getAttribute('data-src'); img.classList.add('loaded'); });
        renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
        if(totalPages<=1){ pagWrap.innerHTML=''; return; }
        let html='<ul class="pagination">';
        html+=`<li class="page-item ${currentPage===1?'disabled':''}"><a class="page-link" data-page="${currentPage-1}"><i class="fa-solid fa-chevron-right"></i></a></li>`;
        for(let i=1;i<=totalPages;i++) html+=`<li class="page-item ${i===currentPage?'active':''}"><a class="page-link" data-page="${i}">${i}</a></li>`;
        html+=`<li class="page-item ${currentPage===totalPages?'disabled':''}"><a class="page-link" data-page="${currentPage+1}"><i class="fa-solid fa-chevron-left"></i></a></li>`;
        html+='</ul>'; pagWrap.innerHTML=html;
        pagWrap.querySelectorAll('.page-link').forEach(l=>l.addEventListener('click',function(e){e.preventDefault();const p=parseInt(this.dataset.page);if(p&&p>=1&&p<=totalPages){currentPage=p;render();window.scrollTo({top:grid.offsetTop-100,behavior:'smooth'});}}));
    }

    function clearFilters(){ filterType.value='all'; filterCapacity.value='all'; filterPriceMin.value=''; filterPriceMax.value=''; sortBy.value='default'; amenityChecks.forEach(c=>c.checked=false); applyFilters(); }

    // Event listeners
    filterType.addEventListener('change',applyFilters); filterCapacity.addEventListener('change',applyFilters);
    filterPriceMin.addEventListener('input',debounce(applyFilters,500)); filterPriceMax.addEventListener('input',debounce(applyFilters,500));
    sortBy.addEventListener('change',applyFilters); amenityChecks.forEach(c=>c.addEventListener('change',applyFilters));
    clearBtn.addEventListener('click',clearFilters); resetBtn.addEventListener('click',clearFilters);
    if(toggleBtn) toggleBtn.addEventListener('click',()=>{ filterBody.classList.toggle('show'); filterBody.style.maxHeight = filterBody.classList.contains('show') ? filterBody.scrollHeight+'px':'0'; });

    function debounce(fn,d){let t;return function(...args){clearTimeout(t);t=setTimeout(()=>fn.apply(this,args),d);};}

    // Init
    filtered=[...suitesData]; render();
})();