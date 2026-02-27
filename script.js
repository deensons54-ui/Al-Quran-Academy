document.addEventListener('DOMContentLoaded', () => {
    /* =========================================================================
       Navbar Scroll Effect
       ========================================================================= */
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* =========================================================================
       Mobile Menu Toggle (Hamburger)
       ========================================================================= */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('active');

        // Toggle Icon between Bars and Times (Close)
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            // Disable body scroll when menu is open
            document.body.style.overflow = 'hidden';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            // Enable body scroll
            document.body.style.overflow = 'auto';
        }
    });

    /* =========================================================================
       Smooth Scrolling for Anchor Links & Active Link State
       ========================================================================= */
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

    navAnchors.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = 'auto';
            }

            // Set Active link
            navAnchors.forEach(a => a.classList.remove('active'));
            this.classList.add('active');

            // Scroll to section gracefully
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Account for fixed navbar height
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    /* =========================================================================
       Intersection Observer for Scroll Animations
       ========================================================================= */
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class to trigger CSS animation
                entry.target.classList.add('visible');
                // Unobserve after animating so it doesn't repeat on same visit
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements that need animation
    const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-right, .slide-in-left, .zoom-in, .slide-up');

    animatedElements.forEach(el => {
        animateOnScroll.observe(el);
    });
});

/* =========================================================================
   WhatsApp Form Submission
   ========================================================================= */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    window.submitToWhatsApp = function (event) {
        event.preventDefault();

        // Get form values
        const name = document.getElementById('custName').value;
        const phone = document.getElementById('custPhone').value;
        const packageSelected = document.getElementById('custPackage').value;
        const message = document.getElementById('custMessage').value;

        // Target WhatsApp Number (without +)
        const targetNumber = '923110252526';

        // Construct Message
        let whatsappMessage = `*نئی انکوائری (New Inquiry)*\n\n`;
        whatsappMessage += `*نام:* ${name}\n`;
        whatsappMessage += `*فون نمبر:* ${phone}\n`;
        if (packageSelected !== 'کوئی انتخاب نہیں کیا / No selection') {
            whatsappMessage += `*منتخب پیکج:* ${packageSelected}\n`;
        }
        whatsappMessage += `*پیغام:*\n${message}`;

        // Encode the entire text for URL
        const encodedText = encodeURIComponent(whatsappMessage);

        // Redirect to WhatsApp
        const whatsappURL = `https://wa.me/${targetNumber}?text=${encodedText}`;
        window.open(whatsappURL, '_blank');

        // Reset form
        document.getElementById('contactForm').reset();
    };
}
