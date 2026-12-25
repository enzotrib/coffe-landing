document.addEventListener('DOMContentLoaded', () => {

    // 0. Theme Toggle (Light / Dark Mode)
    // --------------------------------------------------
    const THEME_STORAGE_KEY = 'brocele-theme';
    const THEME_COLORS = { light: '#F9F1E7', dark: '#140F0D' };
    const themeToggle = document.getElementById('theme-toggle');
    const themeColorMeta = document.getElementById('theme-color-meta');
    const rootEl = document.documentElement;

    function applyTheme(theme, persist = false) {
        const nextTheme = theme === 'dark' ? 'dark' : 'light';
        rootEl.dataset.theme = nextTheme;

        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', THEME_COLORS[nextTheme]);
        }

        if (themeToggle) {
            const isDark = nextTheme === 'dark';
            const iconEl = themeToggle.querySelector('.theme-toggle__icon');
            const labelEl = themeToggle.querySelector('.theme-toggle__label');

            themeToggle.setAttribute('aria-pressed', String(isDark));
            themeToggle.setAttribute(
                'aria-label',
                isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            );
            themeToggle.setAttribute(
                'title',
                isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            );

            if (iconEl) {
                iconEl.classList.toggle('fa-sun', isDark);
                iconEl.classList.toggle('fa-moon', !isDark);
            }

            if (labelEl) {
                labelEl.textContent = isDark ? 'Claro' : 'Oscuro';
            }
        }

        if (persist) {
            try {
                localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
            } catch (_) {
                // Ignorar si localStorage está restringido
            }
        }
    }

    const initialTheme = rootEl.dataset.theme === 'dark' ? 'dark' : 'light';
    applyTheme(initialTheme, false);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = rootEl.dataset.theme === 'dark' ? 'dark' : 'light';
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
        });
    }

    if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleSystemThemeChange = (event) => {
            let hasStoredPreference = false;
            try {
                hasStoredPreference = Boolean(localStorage.getItem(THEME_STORAGE_KEY));
            } catch (_) {
                hasStoredPreference = false;
            }
            if (!hasStoredPreference) {
                applyTheme(event.matches ? 'dark' : 'light', false);
            }
        };

        if (typeof mediaQuery.addEventListener === 'function') {
            mediaQuery.addEventListener('change', handleSystemThemeChange);
        } else if (typeof mediaQuery.addListener === 'function') {
            mediaQuery.addListener(handleSystemThemeChange);
        }
    }

    // 1. Scroll Animations with Intersection Observer
    // --------------------------------------------------
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 
    });

    animatedElements.forEach(el => {
        observer.observe(el);
    });


    // 2. Swiper JS Carousel Initialization
    // --------------------------------------------------
    
    // Products Carousel
    const productsSwiper = new Swiper('.products-swiper', {
        loop: true,
        slidesPerView: 3,
        spaceBetween: 20,
        centeredSlides: true,
        speed: 600,
        navigation: {
            nextEl: '.carousel-navigation .swiper-button-next',
            prevEl: '.carousel-navigation .swiper-button-prev',
        },
        on: {
            init: function() {
                setTimeout(() => updateCenterSlide(this), 100);
            },
            slideChange: function() {
                updateCenterSlide(this);
            },
            transitionEnd: function() {
                updateCenterSlide(this);
            },
            slideChangeTransitionStart: function() {
                // Remover todas las clases center durante la transición
                const slides = this.slides;
                slides.forEach(slide => {
                    const productCard = slide.querySelector('.product-card');
                    if (productCard) {
                        productCard.classList.remove('product-card--center');
                    }
                });
            }
        },
        breakpoints: {
            320: {
                slidesPerView: 1,
                spaceBetween: 20,
                centeredSlides: true,
            },
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
                centeredSlides: true,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20,
                centeredSlides: true,
            },
        }
    });

    // Función para actualizar el slide central
    function updateCenterSlide(swiper) {
        // Remover la clase center de todos los slides
        const allSlides = document.querySelectorAll('.products-swiper .swiper-slide');
        allSlides.forEach(slide => {
            slide.classList.remove('product-card--center');
        });
        
        // Con centeredSlides: true, el slide central es el que está en activeIndex
        const slides = swiper.slides;
        const activeIndex = swiper.activeIndex;
        
        // Agregar la clase al slide que está en el centro
        if (slides[activeIndex]) {
            slides[activeIndex].classList.add('product-card--center');
        }
        
        console.log('Centro actualizado, activeIndex:', activeIndex);
    }

    // Testimonials Carousel
    const testimonialsSwiper = new Swiper('.testimonials-swiper', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 30,
        navigation: {
            nextEl: '.testimonials .swiper-button-next',
            prevEl: '.testimonials .swiper-button-prev',
        },
    });


    // 3. Mobile Navigation & Active Section Highlighting
    // --------------------------------------------------
    const header = document.querySelector('.header');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav');
    const navLinks = Array.from(document.querySelectorAll('.nav__link[href^="#"]'));

    function closeMobileNav() {
        if (!navMenu || !navToggle) return;
        navMenu.classList.remove('is-active');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.toggle('is-active');
            navToggle.classList.toggle('is-active', isActive);
            navToggle.setAttribute('aria-expanded', String(isActive));
        });

        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navMenu.classList.contains('is-active')) {
                closeMobileNav();
            }
        });
    }

    const navTargets = navLinks
        .map(link => {
            const targetId = link.getAttribute('href').slice(1);
            const section = targetId ? document.getElementById(targetId) : null;
            return section ? { link, section } : null;
        })
        .filter(Boolean);

    function updateActiveNavLink() {
        if (!navTargets.length) return;
        const headerOffset = (header ? header.offsetHeight : 115) + 20;
        const scrollPos = window.scrollY + headerOffset;

        const ordered = [...navTargets].sort((a, b) => a.section.offsetTop - b.section.offsetTop);
        let current = ordered[0];

        for (const item of ordered) {
            if (item.section.offsetTop <= scrollPos) {
                current = item;
            }
        }

        navTargets.forEach(({ link }) => {
            link.classList.toggle('is-active', link === current.link);
        });
    }

    window.addEventListener('scroll', updateActiveNavLink, { passive: true });
    window.addEventListener('hashchange', updateActiveNavLink);
    updateActiveNavLink();

});