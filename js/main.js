document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. STICKY HEADER & SCROLL HANDLING
  // ==========================================
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ==========================================
  // 2. MOBILE MENU NAVIGATION TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close menu when clicking navigation link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // ==========================================
  // 3. STATS COUNT-UP ANIMATION
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-number');
  
  const countUp = (element) => {
    const target = parseFloat(element.getAttribute('data-target'));
    const suffix = element.getAttribute('data-suffix') || '';
    const speed = 200; // lower is faster
    let count = 0;
    
    // For decimals like 4.9
    const isDecimal = target % 1 !== 0;
    const increment = isDecimal ? target / speed : Math.ceil(target / speed);

    const updateCount = () => {
      count += increment;
      if (count < target) {
        element.innerText = isDecimal ? count.toFixed(1) + suffix : Math.floor(count) + suffix;
        setTimeout(updateCount, 10);
      } else {
        element.innerText = target + suffix;
      }
    };
    
    updateCount();
  };

  // Trigger counters when scrolled into view
  if (statNumbers.length > 0) {
    const observerOptions = {
      root: null,
      threshold: 0.5
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const numElement = entry.target;
          if (!numElement.classList.contains('counted')) {
            numElement.classList.add('counted');
            countUp(numElement);
          }
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    statNumbers.forEach(num => {
      statsObserver.observe(num);
    });
  }

  // ==========================================
  // 4. FAQ ACCORDION TRANSITIONS
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other FAQs
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        otherAnswer.style.maxHeight = null;
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        item.classList.remove('active');
        answer.style.maxHeight = null;
      }
    });
  });

  // ==========================================
  // 5. COURSE CATEGORY FILTERING (if on courses.html or home)
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const courseCards = document.querySelectorAll('.course-card');

  if (filterButtons.length > 0 && courseCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all filters
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        courseCards.forEach(card => {
          if (filterValue === 'all') {
            card.style.display = 'flex';
          } else {
            const cardCategory = card.getAttribute('data-category');
            if (cardCategory === filterValue) {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          }
        });
      });
    });
  }

  // ==========================================
  // 6. INQUIRY / DEMO CLASS MODAL POPUP
  // ==========================================
  const demoButtons = document.querySelectorAll('.trigger-demo-modal');
  const modalOverlay = document.getElementById('demoModal');
  const modalClose = document.querySelector('.modal-close');
  const inquiryForm = document.getElementById('modalInquiryForm');
  const modalBody = document.querySelector('.modal-body-content');
  const modalSuccess = document.querySelector('.modal-success-content');

  // Open modal
  const openModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent body scroll
    }
  };

  // Close modal
  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = 'auto'; // Restore scroll
      // Reset form and views after close animation completes
      setTimeout(() => {
        if (inquiryForm) inquiryForm.reset();
        if (modalBody) modalBody.style.display = 'block';
        if (modalSuccess) modalSuccess.style.display = 'none';
      }, 300);
    }
  };

  demoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Handle inquiry form submissions (for both index contact forms and modal forms)
  const handleFormSubmit = (form, isModal = false) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect form data
      const name = form.querySelector('[name="student_name"]').value.trim();
      const phone = form.querySelector('[name="student_phone"]').value.trim();
      const studentClass = form.querySelector('[name="student_class"]').value;

      if (!name || !phone || !studentClass) {
        alert('Please fill out all fields.');
        return;
      }

      // Format WhatsApp Message details
      const messageText = `Hello Study Smart Classes! I would like to book a Free Demo Class.\n\n*Details:*\n- Name: ${name}\n- Phone: ${phone}\n- Class: ${studentClass}`;
      const encodedText = encodeURIComponent(messageText);
      const whatsappURL = `https://wa.me/918770014107?text=${encodedText}`;

      if (isModal) {
        // Transition to success screen inside modal
        if (modalBody && modalSuccess) {
          modalBody.style.display = 'none';
          modalSuccess.style.display = 'block';
          
          // Add a link or auto redirect to WhatsApp after a brief delay
          const waLink = document.getElementById('modalSuccessWhatsAppLink');
          if (waLink) {
            waLink.href = whatsappURL;
          }
        }
      } else {
        // For general index page form, open success alert or custom block, then redirect to WhatsApp
        alert('Thank you for registering! We are redirecting you to WhatsApp to confirm your slot.');
        window.open(whatsappURL, '_blank');
      }
    });
  };

  if (inquiryForm) {
    handleFormSubmit(inquiryForm, true);
  }

  const homepageInquiryForm = document.getElementById('homepageInquiryForm');
  if (homepageInquiryForm) {
    handleFormSubmit(homepageInquiryForm, false);
  }

  const contactPageForm = document.getElementById('contactPageForm');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactPageForm.querySelector('[name="name"]').value.trim();
      const phone = contactPageForm.querySelector('[name="phone"]').value.trim();
      const msg = contactPageForm.querySelector('[name="message"]').value.trim();

      const messageText = `Hello Study Smart Classes Neemuch!\n\nI have a general inquiry:\n- Name: ${name}\n- Phone: ${phone}\n- Message: ${msg}`;
      const encodedText = encodeURIComponent(messageText);
      window.open(`https://wa.me/918770014107?text=${encodedText}`, '_blank');
    });
  }

  // ==========================================
  // 7. FLOATING WHATSAPP BUTTON TRIGGER
  // ==========================================
  const whatsappWidget = document.getElementById('whatsappWidget');
  if (whatsappWidget) {
    whatsappWidget.addEventListener('click', () => {
      const defaultMsg = "Hello Study Smart Classes (SSC NMH)! I would like to inquire about your coaching classes.";
      window.open(`https://wa.me/918770014107?text=${encodeURIComponent(defaultMsg)}`, '_blank');
    });
  }

  // Highlight active page link in header
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});
