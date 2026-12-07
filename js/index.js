// Navbar Toggler for Mobile
        const navbarToggleBtn = document.getElementById('navbarToggleBtn');
        const navbarNav = document.querySelector('.navbar-nav');

        navbarToggleBtn.addEventListener('click', () => {
            navbarNav.classList.toggle('show');
        });

        // Education tabs logic
        const eduTabs = document.querySelectorAll('#educationTabs a');
        const eduPanels = document.querySelectorAll('.education-content > div');

        eduTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Deactivate all tabs
                eduTabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                    t.setAttribute('tabindex', '-1');
                });
                // Hide all panel content
                eduPanels.forEach(panel => panel.hidden = true);

                // Activate clicked tab & panel
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                tab.setAttribute('tabindex', '0');
                const tabId = tab.getAttribute('data-tab');
                document.getElementById(tabId + 'Panel').hidden = false;
                document.getElementById(tabId + 'Panel').focus();
            });
        });

        // Portfolio filtering
        const portfolioButtons = document.querySelectorAll('#portfolio .portfolio-nav button');
        const galleryItems = document.querySelectorAll('#portfolio .gallery-item');

        portfolioButtons.forEach(button => {
            button.addEventListener('click', () => {
                portfolioButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.setAttribute('aria-pressed', 'false');
                });
                button.classList.add('active');
                button.setAttribute('aria-pressed', 'true');

                const category = button.getAttribute('data-category');
                galleryItems.forEach(item => {
                    if (item.dataset.category === category) {
                        item.style.display = '';
                        item.setAttribute('tabindex', '0');
                    } else {
                        item.style.display = 'none';
                        item.setAttribute('tabindex', '-1');
                    }
                });
            });
        });

        // Animate skill bars when skills section is scrolled into view
        const skillBars = document.querySelectorAll('#skills .skill-bar');
        const skillsSection = document.getElementById('skills');

        function animateSkillBars() {
            skillBars.forEach(bar => {
                const percent = getComputedStyle(bar.parentElement).getPropertyValue('--skill-percent');
                bar.style.width = '0';
                setTimeout(() => (bar.style.width = percent), 100);
            });
        }

        let skillsAnimated = false;
        window.addEventListener('scroll', () => {
            const rect = skillsSection.getBoundingClientRect();
            if (!skillsAnimated && rect.top < window.innerHeight) {
                animateSkillBars();
                skillsAnimated = true;
            }
        });

        // Scroll to top button
        const scrollTopBtn = document.getElementById('scrollTopBtn');
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.style.display = 'flex';
            } else {
                scrollTopBtn.style.display = 'none';
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Contact form submit - basic validation and alert (simulate send)
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', e => {
            e.preventDefault();

            // Simple validation
            if (
                !contactForm.firstName.value.trim() ||
                !contactForm.lastName.value.trim() ||
                !contactForm.email.value.trim() ||
                !contactForm.message.value.trim()
            ) {
                alert('Please fill in all required fields.');
                return;
            }

            alert('Thank you for contacting! Your message has been received.');
            contactForm.reset();
        });

/* =====================================================
   TAMBAHAN: fitur tampilan modern
   (kode di atas tidak diubah)
   ===================================================== */

// 1) Tutup menu mobile setelah link diklik
(function () {
    const collapseEl = document.getElementById('navbarNav');
    if (!collapseEl || typeof bootstrap === 'undefined') return;
    collapseEl.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (collapseEl.classList.contains('show')) {
                bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
            }
        });
    });
})();

// 2) Menu aktif mengikuti posisi scroll
(function () {
    const links = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = [...links]
        .map(a => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(sec => spy.observe(sec));
})();

// 3) Persentase di samping nama skill
document.querySelectorAll('#skills .skill-card').forEach(card => {
    const percent = card.style.getPropertyValue('--skill-percent').trim();
    const name = card.querySelector('.skill-name');
    if (percent && name) {
        const span = document.createElement('span');
        span.className = 'skill-percent';
        span.textContent = percent;
        name.appendChild(span);
    }
});

// 4) Filter awal Portfolio sesuai tab yang aktif
(function () {
    const activeBtn = document.querySelector('#portfolio .portfolio-nav button.active');
    if (activeBtn) activeBtn.click();
})();

// 5) Animasi muncul saat scroll
(function () {
    const targets = document.querySelectorAll(
        '.section-title, #about .profile-card, #about .education-tabs, .skill-card, ' +
        '.service-cards .card, .portfolio-nav, .desain-nav, .gallery-item, .contact-wrapper'
    );
    targets.forEach(el => el.classList.add('reveal'));
    if (!('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('in'));
        return;
    }
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    targets.forEach(el => io.observe(el));
})();

// 6) Lightbox: klik gambar galeri untuk memperbesar
(function () {
    const box = document.getElementById('lightbox');
    if (!box) return;
    const img = box.querySelector('img');
    const caption = box.querySelector('.lightbox-caption');
    const closeBtn = box.querySelector('.lightbox-close');

    function open(item) {
        const src = item.querySelector('img');
        const title = item.querySelector('.gallery-item-overlay');
        img.src = src.currentSrc || src.src;
        img.alt = src.alt;
        caption.textContent = title ? title.textContent : '';
        box.hidden = false;
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }
    function close() {
        box.hidden = true;
        img.src = '';
        document.body.style.overflow = '';
    }

    document.querySelectorAll('#portfolio .gallery-item, #desain .gallery-item').forEach(item => {
        item.addEventListener('click', () => open(item));
        item.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item); }
        });
    });
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
})();
