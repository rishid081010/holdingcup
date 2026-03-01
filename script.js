document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const heroImg = document.getElementById('hero-img');
    const sections = document.querySelectorAll('section');

    // 1. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Parallax Effect for Hero Image
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        // Slow down movement for parallax
        heroImg.style.transform = `translateY(${scrollY * 0.4}px)`;
    });

    // 3. Section Reveal Animation on Scroll
    const observerOptions = {
        threshold: 0.2
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once revealed, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add('section-hidden');
        sectionObserver.observe(section);
    });

    // 4. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Add staggered animation for menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Added CSS via JS for reveal effect
const style = document.createElement('style');
style.textContent = `
    .section-hidden {
        opacity: 0;
        transform: translateY(40px);
        transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    .menu-item {
        opacity: 0;
        transform: scale(0.9);
        transition: all 0.6s ease;
    }
    .revealed .menu-item {
        opacity: 1;
        transform: scale(1);
    }
`;
document.head.appendChild(style);
