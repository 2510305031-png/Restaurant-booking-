document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed navbar
                const offset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Booking Form Validation ---
    const bookingForm = document.getElementById('booking-form');
    const successMessage = document.getElementById('success-message');
    const guestNameSpan = document.getElementById('guest-name');
    const bookAnotherBtn = document.getElementById('book-another');

    // Prevent default validation tooltips
    bookingForm.setAttribute('novalidate', true);

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Form Fields
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const dateInput = document.getElementById('date');
        const timeInput = document.getElementById('time');
        const guestsInput = document.getElementById('guests');

        // Validation Rules
        
        // Name Validation
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Please enter your full name');
            isValid = false;
        } else {
            removeError(nameInput);
        }

        // Email Validation
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Please enter your email address');
            isValid = false;
        } else if (!emailInput.value.match(emailPattern)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            removeError(emailInput);
        }

        // Phone Validation (simple check for mostly digits and length)
        const phonePattern = /^[\d\s\-\+\(\)]{7,15}$/;
        if (phoneInput.value.trim() === '') {
            showError(phoneInput, 'Please enter your phone number');
            isValid = false;
        } else if (!phoneInput.value.match(phonePattern)) {
            showError(phoneInput, 'Please enter a valid phone number');
            isValid = false;
        } else {
            removeError(phoneInput);
        }

        // Date Validation
        if (dateInput.value === '') {
            showError(dateInput, 'Please select a date');
            isValid = false;
        } else {
            removeError(dateInput);
        }

        // Time Validation
        if (timeInput.value === '') {
            showError(timeInput, 'Please select a time');
            isValid = false;
        } else {
            removeError(timeInput);
        }

        // Guests Validation
        if (guestsInput.value === '') {
            showError(guestsInput, 'Please select number of guests');
            isValid = false;
        } else {
            removeError(guestsInput);
        }

        // If all valid, show success message
        if (isValid) {
            // Update guest name in success message
            guestNameSpan.textContent = nameInput.value.trim().split(' ')[0]; // Use first name
            
            // Hide form and show success message
            bookingForm.classList.add('hidden');
            successMessage.classList.remove('hidden');
            
            // Reset form for next time
            bookingForm.reset();
        }
    });

    // Reset Form State when input changes
    const inputs = bookingForm.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.parentElement.classList.contains('error')) {
                removeError(input);
            }
        });
    });

    // Book Another Table Button
    bookAnotherBtn.addEventListener('click', () => {
        successMessage.classList.add('hidden');
        bookingForm.classList.remove('hidden');
    });

    // Helper functions for validation UI
    function showError(inputElement, message) {
        const formGroup = inputElement.parentElement;
        formGroup.classList.add('error');
        const errorSpan = formGroup.querySelector('.error-message');
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }

    function removeError(inputElement) {
        const formGroup = inputElement.parentElement;
        formGroup.classList.remove('error');
    }
});
