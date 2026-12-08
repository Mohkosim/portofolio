/* TechDesain - Portofolio Moh. Kosim */
(function () {
    'use strict';

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasIO = 'IntersectionObserver' in window;

    /* ---------- Mode gelap / terang ---------- */
    const root = document.documentElement;
    const themeBtn = $('#themeToggle');
    const metaTheme = $('meta[name="theme-color"]');
    const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function applyTheme(theme, save) {
        root.setAttribute('data-theme', theme);
        if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#050b1f' : '#f3f7ff');
        if (themeBtn) themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
        if (save) {
            try { localStorage.setItem('theme', theme); } catch (e) { /* abaikan */ }
        }
    }
    applyTheme(root.getAttribute('data-theme') || 'light', false);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
        });
    }
    darkQuery.addEventListener('change', e => {
        let saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) { /* abaikan */ }
        if (!saved) applyTheme(e.matches ? 'dark' : 'light', false);
    });

    /* ---------- Navbar mobile ---------- */
    const header = $('#siteHeader');
    const burger = $('#navbarToggleBtn');

    function setMenu(open) {
        header.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
    }
    burger.addEventListener('click', () => setMenu(!header.classList.contains('open')));
    $$('.nav-link').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); burger.focus(); }
    });
    document.addEventListener('click', e => {
        if (header.classList.contains('open') && !header.contains(e.target)) setMenu(false);
    });

    /* ---------- Menu aktif mengikuti scroll ---------- */
    const navLinks = $$('.nav-link');
    if (hasIO) {
        const spy = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        navLinks.forEach(a => {
            const target = $(a.getAttribute('href'));
            if (target) spy.observe(target);
        });
    }

    /* ---------- Tab About (mouse + keyboard) ---------- */
    const tabs = $$('#educationTabs [role="tab"]');

    function selectTab(tab, focus) {
        tabs.forEach(t => {
            const on = t === tab;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', String(on));
            t.tabIndex = on ? 0 : -1;
            const panel = document.getElementById(t.dataset.tab + 'Panel');
            if (panel) panel.hidden = !on;
        });
        if (focus) tab.focus();
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => selectTab(tab, false));
        tab.addEventListener('keydown', e => {
            let next = null;
            if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
            else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
            else if (e.key === 'Home') next = tabs[0];
            else if (e.key === 'End') next = tabs[tabs.length - 1];
            if (next) { e.preventDefault(); selectTab(next, true); }
        });
    });

    /* ---------- Filter Portfolio ---------- */
    const chips = $$('#portfolio .portfolio-nav button');
    const items = $$('#portfolio .gallery-item');

    function filterGallery(category) {
        chips.forEach(b => {
            const on = b.dataset.category === category;
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', String(on));
        });
        items.forEach(item => {
            const show = item.dataset.category === category;
            item.hidden = !show;
            item.classList.remove('is-entering');
            if (show) {
                void item.offsetWidth;
                item.classList.add('is-entering');
            }
        });
    }
    chips.forEach(b => b.addEventListener('click', () => filterGallery(b.dataset.category)));
    const firstChip = $('#portfolio .portfolio-nav button.active') || chips[0];
    if (firstChip) filterGallery(firstChip.dataset.category);

    /* ---------- Lightbox ---------- */
    const box = $('#lightbox');
    const boxImg = $('img', box);
    const boxCaption = $('.lightbox-caption', box);
    const boxClose = $('.lightbox-close', box);
    let lastFocus = null;

    function openBox(item) {
        const src = $('img', item);
        const title = $('.gallery-item-overlay', item);
        lastFocus = item;
        boxImg.src = src.currentSrc || src.src;
        boxImg.alt = src.alt;
        boxCaption.textContent = title ? title.textContent : (item.dataset.caption || '');
        box.hidden = false;
        document.body.style.overflow = 'hidden';
        boxClose.focus();
    }
    function closeBox() {
        box.hidden = true;
        boxImg.removeAttribute('src');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    }
    items.forEach(item => {
        item.addEventListener('click', () => openBox(item));
        item.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBox(item); }
        });
    });
    $$('.cert-thumb').forEach(btn => btn.addEventListener('click', () => openBox(btn)));
    boxClose.addEventListener('click', closeBox);
    box.addEventListener('click', e => { if (e.target === box) closeBox(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) closeBox(); });

    /* ---------- Tombol Hire Me ---------- */
    $$('[data-scroll]').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = $(btn.dataset.scroll);
            if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        });
    });

    /* ---------- Tombol ke atas ---------- */
    const topBtn = $('#scrollTopBtn');
    function toggleTopBtn() { topBtn.classList.toggle('show', window.scrollY > 320); }
    window.addEventListener('scroll', toggleTopBtn, { passive: true });
    toggleTopBtn();
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

    /* ---------- Form kontak ---------- */
    const form = $('#contactForm');
    const status = $('#formStatus');
    const required = ['firstName', 'lastName', 'email', 'message'].map(id => document.getElementById(id));

    function setStatus(msg, type) {
        status.textContent = msg;
        status.className = 'form-status full' + (type ? ' ' + type : '');
    }
    required.forEach(field => field.addEventListener('input', () => field.removeAttribute('aria-invalid')));

    form.addEventListener('submit', e => {
        e.preventDefault();
        let firstInvalid = null;
        required.forEach(field => {
            const bad = !field.value.trim() || !field.checkValidity();
            field.setAttribute('aria-invalid', String(bad));
            if (!bad) field.removeAttribute('aria-invalid');
            if (bad && !firstInvalid) firstInvalid = field;
        });
        if (firstInvalid) {
            setStatus('Please fill in all required fields.', 'error');
            firstInvalid.focus();
            return;
        }
        setStatus('Thank you for contacting! Your message has been received.', 'success');
        form.reset();
    });

    /* ---------- Animasi muncul saat scroll + bar skill ---------- */
    const revealTargets = $$('.section-title, .skill-group-head, .profile-card, .education-tabs, .skill-card, .service-cards .card, .portfolio-nav, .contact-wrapper > *');
    revealTargets.forEach(el => el.classList.add('reveal'));

    if (hasIO && !reduceMotion) {
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealTargets.forEach(el => io.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('in'));
    }
})();
