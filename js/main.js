// ==================== DOMContentLoaded ====================
document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  initMobileMenu();

  // To Top Button
  initToTopButton();

  // Smooth Scroll
  initSmoothScroll();

  // Testimonial Slider (if exists)
  initTestimonialSlider();

  // Form Validation
  initFormValidation();
});

// ==================== Mobile Menu ====================
function initMobileMenu() {
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('header nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function() {
      menuToggle.classList.toggle('active');
      nav.classList.toggle('active');

      // Prevent body scroll when menu is open
      if (nav.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    // Close menu when clicking on a link
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
}

// ==================== To Top Button ====================
function initToTopButton() {
  const toTopButton = document.querySelector('.to-top');

  if (toTopButton) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        toTopButton.classList.add('visible');
      } else {
        toTopButton.classList.remove('visible');
      }
    });

    // Scroll to top when clicked
    toTopButton.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ==================== Smooth Scroll ====================
function initSmoothScroll() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // Don't prevent default for # only (to-top button)
      if (href === '#') return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ==================== Testimonial Slider ====================
function initTestimonialSlider() {
  const slider = document.querySelector('.testimonial-slider');

  if (!slider) return;

  const testimonials = slider.querySelectorAll('.testimonial');

  if (testimonials.length <= 1) return;

  let currentIndex = 0;

  // Hide all testimonials except the first one
  testimonials.forEach((testimonial, index) => {
    if (index !== 0) {
      testimonial.style.display = 'none';
    }
  });

  // Create navigation buttons
  const navContainer = document.createElement('div');
  navContainer.className = 'slider-nav';
  navContainer.style.cssText = 'display: flex; justify-content: center; gap: 1rem; margin-top: 2rem;';

  const prevButton = document.createElement('button');
  prevButton.textContent = '← 前へ';
  prevButton.className = 'btn-primary';
  prevButton.style.cssText = 'padding: 0.75rem 1.5rem;';

  const nextButton = document.createElement('button');
  nextButton.textContent = '次へ →';
  nextButton.className = 'btn-primary';
  nextButton.style.cssText = 'padding: 0.75rem 1.5rem;';

  navContainer.appendChild(prevButton);
  navContainer.appendChild(nextButton);
  slider.appendChild(navContainer);

  // Function to show testimonial
  function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
      testimonial.style.display = i === index ? 'block' : 'none';
    });
  }

  // Previous button
  prevButton.addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentIndex);
  });

  // Next button
  nextButton.addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  });

  // Auto-slide every 5 seconds
  setInterval(function() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }, 5000);
}

// ==================== Form Validation ====================
function initFormValidation() {
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      // Get all required fields
      const requiredFields = form.querySelectorAll('[required]');
      let isValid = true;

      requiredFields.forEach(field => {
        // Remove previous error styling
        field.style.borderColor = '';

        // Check if field is empty
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#e74c3c';
        }

        // Validate email format
        if (field.type === 'email' && field.value.trim()) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(field.value)) {
            isValid = false;
            field.style.borderColor = '#e74c3c';
          }
        }
      });

      if (!isValid) {
        e.preventDefault();
        alert('必須項目をすべて正しく入力してください。');
      }
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value.trim()) {
          this.style.borderColor = '#e74c3c';
        } else if (this.type === 'email' && this.value.trim()) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          this.style.borderColor = emailPattern.test(this.value) ? '' : '#e74c3c';
        } else {
          this.style.borderColor = '';
        }
      });
    });
  });
}

// ==================== Scroll Animations (Optional) ====================
// Observe elements and add animations when they come into view
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
}

// Uncomment to enable scroll animations
// initScrollAnimations();
