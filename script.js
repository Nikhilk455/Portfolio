// ===== MOBILE NAVIGATION TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        link.classList.add('active');
    });
});

// ===== ACTIVE NAVIGATION LINK =====
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ===== FORM VALIDATION =====
const contactForm = document.getElementById('contactForm');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation rules
const validationRules = {
    name: {
        errorId: 'nameError',
        validate: (value) => value.trim().length >= 3,
        message: 'Name must be at least 3 characters long'
    },
    email: {
        errorId: 'emailError',
        validate: (value) => emailRegex.test(value),
        message: 'Please enter a valid email address'
    },
    message: {
        errorId: 'messageError',
        validate: (value) => value.trim().length >= 10,
        message: 'Message must be at least 10 characters long'
    }
};

// Clear error message on input
Object.keys(validationRules).forEach(fieldName => {
    const field = document.getElementById(fieldName);
    if (field) {
        field.addEventListener('input', () => {
            const errorElement = document.getElementById(validationRules[fieldName].errorId);
            errorElement.textContent = '';
            errorElement.classList.remove('show');
            field.style.borderColor = '';
        });
    }
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validate each field
    for (const fieldName in validationRules) {
        const field = document.getElementById(fieldName);
        const rule = validationRules[fieldName];
        const errorElement = document.getElementById(rule.errorId);
        
        if (!rule.validate(field.value)) {
            isValid = false;
            errorElement.textContent = rule.message;
            errorElement.classList.add('show');
            field.style.borderColor = '#e74c3c';
        } else {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
            field.style.borderColor = '';
        }
    }
    
    // If valid, show success message and reset form
    if (isValid) {
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    }
});

// ===== SMOOTH SCROLL BEHAVIOR =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe project cards and skill badges for animation
document.querySelectorAll('.project-card, .skill-badge').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    observer.observe(element);
});

console.log('Portfolio loaded successfully! ✨');
