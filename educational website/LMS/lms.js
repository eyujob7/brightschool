// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Modal functionality
    const modal = document.getElementById('loginModal');
    const studentLoginBtn = document.getElementById('studentLoginBtn');
    const teacherLoginBtn = document.getElementById('teacherLoginBtn');
    const closeBtn = document.querySelector('.close');
    const modalTitle = document.getElementById('modalTitle');
    
    // Open modal for student login
    studentLoginBtn.addEventListener('click', function() {
        modalTitle.textContent = 'Student Login';
        modal.style.display = 'block';
    });
    
    // Open modal for teacher login
    teacherLoginBtn.addEventListener('click', function() {
        modalTitle.textContent = 'Teacher Login';
        modal.style.display = 'block';
    });
    
    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });
    
    // Form submission
    const loginForm = document.querySelector('.login-form');
    const contactForm = document.querySelector('.contact-form');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Login functionality would be implemented here!');
        modal.style.display = 'none';
    });
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
});