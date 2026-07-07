/* ═══════════════════════════════════════════════════════════
   LAIA GALVEZ — Portfolio Interactions
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Page Loader ──
    const pageLoader = document.getElementById('pageLoader');
    if (pageLoader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                pageLoader.classList.add('hidden');
            }, 400);
        });
        // Fallback: hide loader after 2s even if load event already fired
        setTimeout(() => {
            pageLoader.classList.add('hidden');
        }, 2000);
    }

    // ── Theme Toggle ──
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;
    const iconSun = themeToggle ? themeToggle.querySelector('.icon-sun') : null;
    const iconMoon = themeToggle ? themeToggle.querySelector('.icon-moon') : null;

    function setTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        updateThemeIcons(theme);
    }

    function updateThemeIcons(theme) {
        if (!iconSun || !iconMoon) return;
        if (theme === 'dark') {
            iconSun.style.display = 'block';
            iconMoon.style.display = 'none';
        } else {
            iconSun.style.display = 'none';
            iconMoon.style.display = 'block';
        }
    }

    // Init theme from localStorage or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = htmlEl.getAttribute('data-theme');
            setTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    // ── Hamburger Menu ──
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const mobileOverlay = document.getElementById('mobileOverlay');

    function closeMenu() {
        if (hamburger) hamburger.classList.remove('active');
        if (navLinks) navLinks.classList.remove('active');
        if (mobileOverlay) mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            if (mobileOverlay) mobileOverlay.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : '';
        });
    }

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMenu);
    }

    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // ── Scroll Progress Bar ──
    const scrollProgress = document.getElementById('scrollProgress');

    function updateScrollProgress() {
        if (!scrollProgress) return;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = scrollPercent + '%';
    }

    // ── Navbar Scroll Effects ──
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavScroll() {
        if (!navbar) return;
        const scrollTop = window.scrollY;
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = scrollTop;
    }

    // ── Active Nav Link ──
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        const scrollPos = window.scrollY + 150;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    }

    // Throttled scroll handler
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateScrollProgress();
                handleNavScroll();
                updateActiveLink();
                ticking = false;
            });
            ticking = true;
        }
    });

    // ── Smooth Scrolling ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPos = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Back to Top ──
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ── Intersection Observer for Animations ──
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up, .fade-in').forEach(el => {
        observer.observe(el);
    });

    // ── Custom Cursor ──
    const cursorDot = document.getElementById('cursorDot');
    const cursorOutline = document.getElementById('cursorOutline');

    if (cursorDot && cursorOutline && window.matchMedia('(hover: hover)').matches) {
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        // Smooth outline follow
        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effect on interactive elements
        const hoverTargets = document.querySelectorAll('a, button, .project-card, .project-card-small, .competency-card, .social-link, .stat-item');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            target.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    } else {
        // Hide cursor elements on touch devices
        if (cursorDot) cursorDot.style.display = 'none';
        if (cursorOutline) cursorOutline.style.display = 'none';
    }

    // ── Typing Effect ──
    const typingEl = document.getElementById('typingText');
    if (typingEl) {
        const roles = [
            'AI Engineer building intelligent systems.',
            'Robotics Developer writing code for autonomous machines.',
            'UX Researcher designing for real people.',
            'Neuroscientist turned technologist.',
            'Full-Stack Developer crafting end-to-end solutions.'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 50;

        function typeText() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typingEl.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 25;
            } else {
                typingEl.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 55;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                // Pause at end
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 400;
            }

            setTimeout(typeText, typeSpeed);
        }

        // Start typing after hero animation
        setTimeout(typeText, 1200);
    }

    // ── Hero Canvas Particles ──
    const heroCanvas = document.getElementById('heroCanvas');
    if (heroCanvas) {
        const ctx = heroCanvas.getContext('2d');
        let particles = [];
        let animationId;

        function resizeCanvas() {
            const hero = heroCanvas.parentElement;
            heroCanvas.width = hero.offsetWidth;
            heroCanvas.height = hero.offsetHeight;
        }

        function createParticles() {
            particles = [];
            const area = heroCanvas.width * heroCanvas.height;
            const count = Math.min(Math.floor(area / 12000), 80);

            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * heroCanvas.width,
                    y: Math.random() * heroCanvas.height,
                    vx: (Math.random() - 0.5) * 0.4,
                    vy: (Math.random() - 0.5) * 0.4,
                    radius: Math.random() * 2 + 1,
                    opacity: Math.random() * 0.5 + 0.2
                });
            }
        }

        function getParticleColor() {
            const theme = htmlEl.getAttribute('data-theme');
            return theme === 'dark'
                ? { dot: 'rgba(212, 115, 125, ', line: 'rgba(212, 115, 125, ' }
                : { dot: 'rgba(74, 83, 63, ', line: 'rgba(74, 83, 63, ' };
        }

        function drawParticles() {
            ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
            const colors = getParticleColor();

            particles.forEach((p, i) => {
                // Move
                p.x += p.vx;
                p.y += p.vy;

                // Wrap around
                if (p.x < 0) p.x = heroCanvas.width;
                if (p.x > heroCanvas.width) p.x = 0;
                if (p.y < 0) p.y = heroCanvas.height;
                if (p.y > heroCanvas.height) p.y = 0;

                // Draw dot
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = colors.dot + p.opacity + ')';
                ctx.fill();

                // Connect nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[j].x - p.x;
                    const dy = particles[j].y - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        const lineOpacity = (1 - dist / 120) * 0.15;
                        ctx.strokeStyle = colors.line + lineOpacity + ')';
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            });

            animationId = requestAnimationFrame(drawParticles);
        }

        resizeCanvas();
        createParticles();
        drawParticles();

        window.addEventListener('resize', () => {
            resizeCanvas();
            createParticles();
        });

        // Pause animation when not visible for performance
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (!animationId) drawParticles();
                } else {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
            });
        }, { threshold: 0 });

        heroObserver.observe(heroCanvas.parentElement);
    }

    // ── Project Carousel ──
    const carousel = document.getElementById('projectCarousel');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');

    if (carousel && prevBtn && nextBtn) {
        const scrollAmount = 300; // Adjust based on card width
        
        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    // ── Image Lightbox ──
    const galleryImages = document.querySelectorAll('.gallery-img');
    if (galleryImages.length > 0) {
        // Create lightbox elements
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        
        const lightboxImg = document.createElement('img');
        lightboxImg.className = 'lightbox-img';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'lightbox-close';
        closeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
        
        lightbox.appendChild(lightboxImg);
        lightbox.appendChild(closeBtn);
        document.body.appendChild(lightbox);
        
        // Open lightbox
        galleryImages.forEach(img => {
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            });
        });
        
        // Close lightbox
        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => { lightboxImg.src = ''; }, 300); // Clear image after animation
        };
        
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
        });
    }

    // ── Next Project Navigation ──
    const projectsList = [
        { url: 'innovation-projects.html', title: 'Innovation & AI Integration' },
        { url: 'perceptual-learning.html', title: 'Neurocognitive Research' },
        { url: 'arcade-run.html', title: 'Arcade Run Game' },
        { url: 'kitchen-stories.html', title: 'Kitchen Stories' },
        { url: 'homer-game.html', title: "Homer Simpson's Donut Game" },
        { url: 'mandala-art.html', title: 'Mandala Art' },
        { url: 'acoustic-traits.html', title: 'Acoustic Research' },
        { url: 'neurofind.html', title: 'Neurofind' },
        { url: 'lets-go.html', title: "Let's Go!" },
        { url: 'retro-film.html', title: 'Retro Film Enthusiast' },
        { url: 'portfolio-web.html', title: 'Personal Portfolio' }
    ];

    const currentFilename = window.location.pathname.split('/').pop();
    const currentIndex = projectsList.findIndex(p => p.url === currentFilename);

    if (currentIndex !== -1) {
        const nextIndex = (currentIndex + 1) % projectsList.length;
        const nextProject = projectsList[nextIndex];
        
        const projectContainer = document.querySelector('.project-grid')?.parentElement || 
                                 document.querySelector('.accordion-list')?.parentElement ||
                                 document.querySelector('footer').previousElementSibling.querySelector('.container');
        
        if (projectContainer) {
            const nextBlock = document.createElement('a');
            nextBlock.href = nextProject.url;
            nextBlock.className = 'next-project-block fade-up';
            nextBlock.innerHTML = `
                <span class="next-project-label">Next Project</span>
                <h3 class="next-project-title">${nextProject.title}</h3>
                <div class="next-project-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
            `;
            projectContainer.appendChild(nextBlock);
            
            // Observe for animation
            if (typeof observer !== 'undefined') {
                observer.observe(nextBlock);
            }
        }
    }

    // ── Initialize ──
    updateScrollProgress();
    handleNavScroll();
    updateActiveLink();
});
