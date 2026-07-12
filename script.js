/* -------------------------------------------------------------
   Lenz Photography Portfolio - Application Logic & Interaction
   ------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    
    // ---------------------------------------------------------
    // 1. Custom Cursor Logic
    // ---------------------------------------------------------
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Instant position for the inner dot
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });
    
    // Smooth trailing effect for outer circle using requestAnimationFrame
    function animateCursor() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        // Interpolation speed (adjust for more/less lag)
        cursorX += dx * 0.15;
        cursorY += dy * 0.15;
        
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover interactions for links, buttons and lists
    const interactiveElements = document.querySelectorAll('a, button, .menu-link, .dot, .portfolio-list li, .header-link');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
            cursorDot.style.display = 'none'; // Hide inner dot on hover for elegance
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
            cursorDot.style.display = 'block';
        });
    });
    
    // ---------------------------------------------------------
    // 2. Full-Screen Menu Toggle
    // ---------------------------------------------------------
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const menuOverlay = document.getElementById('menu-overlay');
    const menuLinks = document.querySelectorAll('.menu-link');
    
    function openMenu() {
        menuOverlay.classList.add('open');
        // Prevent body scrolling when overlay is active
        document.body.style.overflow = 'hidden';
    }
    
    function closeMenu() {
        menuOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }
    
    menuToggleBtn.addEventListener('click', openMenu);
    menuCloseBtn.addEventListener('click', closeMenu);
    
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            closeMenu();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // ---------------------------------------------------------
    // 3. Scroll Snap Navigation & Intersection Observer
    // ---------------------------------------------------------
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const currentSlideIndicator = document.getElementById('current-slide');
    
    // Update active UI elements based on current slide index
    function updateActiveState(index) {
        // Update number display in sidebar (with leading zero)
        const displayIndex = String(index + 1).padStart(2, '0');
        currentSlideIndicator.textContent = displayIndex;
        
        // Update Dot indicators
        dots.forEach((dot, idx) => {
            if (idx === index) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
        
        // Handle dark / light theme sidebar toggle dynamically
        const currentSlide = slides[index];
        if (currentSlide.classList.contains('dark-theme')) {
            document.body.classList.add('on-dark-slide');
            document.body.classList.add('dark-cursor');
        } else {
            document.body.classList.remove('on-dark-slide');
            document.body.classList.remove('dark-cursor');
        }
        
        // Trigger exit / entry animations inside slides
        slides.forEach((slide, idx) => {
            if (idx === index) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
    }
    
    // Observer options: triggers when slide is 50% in viewport
    const observerOptions = {
        root: document.getElementById('slides-container'),
        threshold: 0.5
    };
    
    const slideObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = parseInt(entry.target.getAttribute('data-index'), 10);
                updateActiveState(index);
            }
        });
    }, observerOptions);
    
    // Attach observer to each slide
    slides.forEach(slide => {
        slideObserver.observe(slide);
    });
    
    // ---------------------------------------------------------
    // 4. Dot Click Navigation
    // ---------------------------------------------------------
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'), 10);
            const targetSlide = slides[slideIndex];
            
            if (targetSlide) {
                targetSlide.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Keyboard Navigation support (Up/Down arrow keys)
    document.addEventListener('keydown', (e) => {
        const activeSlide = document.querySelector('.slide.active');
        if (!activeSlide) return;
        
        const currentIndex = parseInt(activeSlide.getAttribute('data-index'), 10);
        
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            const nextSlide = slides[currentIndex + 1];
            if (nextSlide) {
                nextSlide.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            const prevSlide = slides[currentIndex - 1];
            if (prevSlide) {
                prevSlide.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
