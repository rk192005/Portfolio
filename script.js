/**
 * Portfolio — Rajkumar D
 * Theme toggle, interactive category filters, navigation, and utilities
 */

(function () {
    'use strict';

    // ============================================
    // THEME TOGGLE (Light / Dark)
    // ============================================
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeLabel = document.getElementById('themeLabel');

    function syncThemeUI(theme) {
        const isDark = theme === 'dark';
        if (themeLabel) {
            themeLabel.textContent = isDark ? 'Light' : 'Dark';
        }
        if (themeToggle) {
            themeToggle.setAttribute(
                'aria-label',
                isDark ? 'Switch to light theme' : 'Switch to dark theme'
            );
        }
    }

    syncThemeUI(root.getAttribute('data-theme') || 'light');

    themeToggle?.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try {
            localStorage.setItem('portfolio-theme', next);
        } catch (e) {
            // Ignore storage errors in restricted contexts
        }
        syncThemeUI(next);
    });

    // ============================================
    // MOBILE NAVIGATION
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    function closeMenu() {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('open');
        hamburger?.setAttribute('aria-expanded', 'false');
    }

    hamburger?.addEventListener('click', () => {
        const isOpen = navMenu?.classList.toggle('open');
        hamburger.classList.toggle('active', Boolean(isOpen));
        hamburger.setAttribute('aria-expanded', String(Boolean(isOpen)));
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMenu();
        }
    });

    // ============================================
    // SCROLLSPY ACTIVE NAV LINK
    // ============================================
    const sections = document.querySelectorAll('main section[id]');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 120;
        let currentId = '';

        sections.forEach((section) => {
            if (scrollPos >= section.offsetTop) {
                currentId = section.id;
            }
        });

        navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${currentId}`;
            link.classList.toggle('active', matches);
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // ============================================
    // CATEGORY FILTERS (PROJECTS & SKILLS)
    // ============================================
    const filterConfigs = {
        projects: {
            gridId: 'projectsGrid',
            itemSelector: '.project-card'
        },
        skills: {
            gridId: 'skillsGrid',
            itemSelector: '.skill-group'
        }
    };

    document.querySelectorAll('.filter-bar[data-filter-group]').forEach((bar) => {
        const groupName = bar.getAttribute('data-filter-group');
        const config = filterConfigs[groupName];
        if (!config) return;

        const grid = document.getElementById(config.gridId);
        if (!grid) return;

        const buttons = bar.querySelectorAll('.filter-btn');
        const items = grid.querySelectorAll(config.itemSelector);

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter') || 'all';

                buttons.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-pressed', String(active));
                });

                items.forEach((item) => {
                    const categories = (item.getAttribute('data-categories') || '')
                        .split(/\s+/)
                        .filter(Boolean);
                    const matches = filter === 'all' || categories.includes(filter);
                    item.classList.toggle('is-hidden', !matches);
                    if (matches) {
                        item.classList.add('visible');
                    }
                });
            });
        });
    });

    // ============================================
    // SCROLL REVEAL (ONE-WAY, NON-DISTRACTING)
    // ============================================
    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('visible'));
    }

    // ============================================
    // COPY TO CLIPBOARD BUTTONS
    // ============================================
    document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy');
            if (!value) return;

            const originalText = btn.textContent;
            try {
                await navigator.clipboard.writeText(value);
                btn.textContent = 'Copied';
            } catch (e) {
                btn.textContent = 'Error';
            }

            setTimeout(() => {
                btn.textContent = originalText;
            }, 1800);
        });
    });

    // ============================================
    // CONTACT FORM (MAILTO COMPOSE)
    // ============================================
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const subject = document.getElementById('subject')?.value.trim() || 'Portfolio Inquiry';
        const message = document.getElementById('message')?.value.trim() || '';

        const bodyLines = [
            `Hi Rajkumar,`,
            '',
            message,
            '',
            `— ${name}${email ? ` (${email})` : ''}`
        ];

        const mailtoUrl =
            `mailto:rk5358@srmist.edu.in?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(bodyLines.join('\n'))}`;

        window.location.href = mailtoUrl;

        if (formStatus) {
            formStatus.textContent = 'Mail client opened with your message draft.';
        }
    });
})();
