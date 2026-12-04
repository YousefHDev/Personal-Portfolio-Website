// ============================================
// PORTFOLIO — MAIN APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ============================================
    // 1. NAVBAR SCROLL STATE
    // ============================================
    const navbar = document.getElementById('navbar');

    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ============================================
    // 2. MOBILE NAVIGATION
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    const closeMenu = () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    };

    hamburger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        hamburger.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // ============================================
    // 3. ACTIVE NAV LINK
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.getAttribute('id');
                navAnchors.forEach((a) => {
                    a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
                });
            });
        },
        { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => sectionObserver.observe(s));

    // ============================================
    // 4. SCROLL REVEAL
    // ============================================
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    // ============================================
    // 5. HERO STAT COUNTERS
    // ============================================
    const counters = document.querySelectorAll('.stat-num');
    const counterObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.dataset.count, 10);
                const duration = 1200;
                const start = performance.now();

                const tick = (now) => {
                    const p = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - p, 3);
                    el.textContent = Math.round(target * eased);
                    if (p < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
                counterObserver.unobserve(el);
            });
        },
        { threshold: 0.6 }
    );
    counters.forEach((c) => counterObserver.observe(c));

    // ============================================
    // 6. PROJECTS DATA & RENDER
    // ============================================
    const projects = [
        {
            title: 'Job Search Platform',
            description:
                'Full backend system with 25+ RESTful endpoints, JWT auth across 3 roles (Admin, Company, User), OTP verification, real-time chat, and MongoDB schema design.',
            tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Socket.IO'],
            liveUrl: null,
            githubUrl: 'https://github.com/YousefHDev/Job-Search-App',
            image: null,
        },
        {
            title: 'Social Media Full Stack API',
            description:
                'Modular backend with 20+ endpoints across Auth, Post, Comment, and User modules — JWT auth, file uploads, and service-layer architecture.',
            tech: ['Node.js', 'GraphQL', 'MongoDB', 'JWT', 'Multer'],
            liveUrl: 'https://social-media-application-7jyg.vercel.app/',
            githubUrl: 'https://github.com/YousefHDev/Social-Media-Application',
            image: 'image/CapturE.jpg',
        },
        {
            title: 'Saraha — Anonymous Messages',
            description:
                'Secure anonymous messaging backend with 15+ endpoints, JWT authentication, user management, and clean service-controller pattern.',
            tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
            liveUrl: 'https://saraha-anonymous-messages-platform-taupe.vercel.app',
            githubUrl: 'https://github.com/YousefHDev/Saraha-Anonymous-messages',
            image: 'image/Capture.png',
        },
        {
            title: 'DevJobs — Job Listing Platform',
            description:
                'Responsive job listing frontend with search, filtering, pagination, dark mode, and reusable React components in a mobile-first layout.',
            tech: ['React.js', 'JavaScript', 'CSS3', 'React Router'],
            liveUrl: 'https://dev-jobs-landing-page.vercel.app/',
            githubUrl: 'https://github.com/YousefHDev/DevJobs-Landing-Page',
            image: 'image/Screenshot 2026-08-06 185509.png',
        },
        {
            title: 'Movie Explorer',
            description:
                'Movie browsing app with OMDb API integration, favorites system, loading states, error handling, and a dark themed UI.',
            tech: ['React.js', 'Axios', 'OMDb API', 'LocalStorage'],
            liveUrl: 'https://movie-explorer-yhdev.vercel.app/',
            githubUrl: 'https://github.com/YousefHDev/Movie-Explorer',
            image: 'image/Screenshot 2026-08-06 185619.png',
        },
    ];

    const projectsGrid = document.getElementById('projectsGrid');

    projects.forEach((project, index) => {
        const card = document.createElement('article');
        card.className = 'project-card';

        const overlayTags = project.tech
            .map((t) => `<span class="tag">${t}</span>`)
            .join('');

        const imageBlock = project.image
            ? `<div class="project-image">
                   <img src="${project.image}" alt="${project.title}" loading="lazy" />
                   <div class="project-overlay">${overlayTags}</div>
               </div>`
            : '';

        const liveLink = project.liveUrl
            ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-ghost">
                   <i class="fas fa-external-link-alt"></i> Live Demo
               </a>`
            : '';

        card.innerHTML = `
            ${imageBlock}
            <div class="project-info">
                ${!project.image ? `<div class="tag-list" style="margin-bottom:0.9rem">${overlayTags}</div>` : ''}
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-links">
                    ${liveLink}
                    <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-ghost">
                        <i class="fab fa-github"></i> Source
                    </a>
                </div>
            </div>
        `;

        projectsGrid.appendChild(card);

        // Stagger reveal once inserted
        setTimeout(() => card.classList.add('visible'), 60 + index * 90);
    });

    // ============================================
    // 7b. EL-DOD SCREENSHOT GALLERY
    // ============================================
    const galleryMain = document.getElementById('galleryMainImg');
    const gallerySource = document.getElementById('galleryMainSource');
    const galleryLink = galleryMain ? galleryMain.closest('a') : null;
    const galleryThumbs = document.querySelectorAll('.gallery-thumb');

    // Keep intrinsic dimensions in sync to preserve aspect ratio / reduce CLS
    if (galleryMain) {
        galleryMain.addEventListener('load', () => {
            if (galleryMain.naturalWidth && galleryMain.naturalHeight) {
                galleryMain.setAttribute('width', galleryMain.naturalWidth);
                galleryMain.setAttribute('height', galleryMain.naturalHeight);
            }
        });
    }

    galleryThumbs.forEach((thumb) => {
        thumb.addEventListener('click', () => {
            const full = thumb.dataset.full;
            const alt = thumb.dataset.alt;
            if (!full || !galleryMain) return;

            if (gallerySource) {
                gallerySource.setAttribute('srcset', full.replace(/\.jpg$/, '.webp'));
            }
            galleryMain.src = full;
            galleryMain.alt = alt;
            if (galleryLink) galleryLink.href = full;

            galleryThumbs.forEach((t) => {
                t.classList.toggle('active', t === thumb);
                t.setAttribute('aria-pressed', String(t === thumb));
            });
        });
    });

    // ============================================
    // 8. CONTACT FORM → FORMSPREE
    // ============================================
    // TODO: replace with your Formspree endpoint, e.g.
    // 'https://formspree.io/f/AbCdEfGh'
    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mljnrvov';
    const TO = 'adhamh430@gmail.com';
    const ENDPOINT_CONFIGURED = !FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID');

    const contactForm = document.getElementById('contactForm');
    const formNote = document.getElementById('formNote');
    const replyToInput = document.getElementById('replyTo');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const submitBtnHTML = submitBtn.innerHTML;
    let submitting = false;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (submitting) return;

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            formNote.textContent = 'Please fill in all fields.';
            formNote.classList.add('error');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            formNote.textContent = 'Please enter a valid email address.';
            formNote.classList.add('error');
            return;
        }

        // Honeypot: bots fill hidden fields — drop silently
        if (contactForm.querySelector('[name="_gotcha"]').value) return;

        if (!ENDPOINT_CONFIGURED) {
            formNote.textContent =
                `Form delivery is not configured yet — please email ${TO} directly.`;
            formNote.classList.add('error');
            return;
        }

        submitting = true;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
        formNote.classList.remove('error');
        formNote.textContent = 'Sending your message…';

        try {
            replyToInput.value = email;
            const res = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({ name, email, _replyto: email, subject, message }),
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            formNote.textContent = "Message sent — I'll get back to you soon.";
            contactForm.reset();
        } catch {
            formNote.textContent =
                `Something went wrong — please email ${TO} directly.`;
            formNote.classList.add('error');
        } finally {
            submitting = false;
            submitBtn.disabled = false;
            submitBtn.innerHTML = submitBtnHTML;
        }
    });

    // ============================================
    // 8. FOOTER YEAR
    // ============================================
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});
