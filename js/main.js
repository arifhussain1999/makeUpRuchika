/* 
================================================================
LUXURY MAKEUP BRAND WEBSITE — GLOBAL JAVASCRIPT
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Global Features
  initLoader();
  initCustomCursor();
  initHeaderScroll();
  initMobileMenu();
  initFaqAccordion();
  initChatbot();
  initNewsletterPopup();
  initScrollCounters();
});

/* ==========================================
   Luxury Loading Screen Control
   ========================================== */
function initLoader() {
  const loader = document.querySelector('.loader-wrapper');
  if (!loader) return;
  
  window.addEventListener('load', () => {
    // Small delay to ensure smooth transition
    setTimeout(() => {
      loader.classList.add('loaded');
      // Dispatch load completion event for GSAP triggers
      window.dispatchEvent(new Event('site-loaded'));
    }, 1800);
  });
  
  // Fallback in case window load doesn't fire immediately
  setTimeout(() => {
    if (!loader.classList.contains('loaded')) {
      loader.classList.add('loaded');
      window.dispatchEvent(new Event('site-loaded'));
    }
  }, 4000);
}

/* ==========================================
   Premium Dynamic Custom Cursor
   ========================================== */
function initCustomCursor() {
  // Check if touch device - do not init custom cursor
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
  
  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  
  const cursorGlow = document.createElement('div');
  cursorGlow.classList.add('custom-cursor-glow');
  
  document.body.appendChild(cursor);
  document.body.appendChild(cursorGlow);
  
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Core cursor matches mouse position instantly
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });
  
  // Animate cursor glow with a slight delay (fluid lag effect)
  function animateGlow() {
    // Interpolation (lerp) for smooth lagging follow
    glowX += (mouseX - glowX) * 0.15;
    glowY += (mouseY - glowY) * 0.15;
    
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
  
  // Add hover states to links, buttons, cards
  const interactiveElements = document.querySelectorAll('a, button, .btn, .interactive-card, .swiper-button-next, .swiper-button-prev, .faq-question, .ba-handle');
  
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      cursorGlow.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      cursorGlow.classList.remove('hovered');
    });
  });
}

/* ==========================================
   Sticky Navbar & Scroll Progress Bar
   ========================================== */
function initHeaderScroll() {
  const header = document.querySelector('header');
  const progressBar = document.querySelector('.scroll-progress-bar');
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Sticky Header class
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    
    // Scroll progress bar
    if (progressBar && docHeight > 0) {
      const scrollPercent = (scrollTop / docHeight) * 100;
      progressBar.style.width = scrollPercent + '%';
    }
  });
}

/* ==========================================
   Mobile Navigation Menu Drawer
   ========================================== */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (!hamburger || !navMenu) return;
  
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is active
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================
   FAQ Accordion Widget
   ========================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    if (!question || !answer) return;
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other accordion items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });
      
      if (!isActive) {
        item.classList.add('active');
        // Calculate standard height including padding
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ==========================================
   Mock Premium AI Chatbot
   ========================================== */
function initChatbot() {
  const floatingBtn = document.querySelector('.chatbot-floating');
  const chatbotBox = document.querySelector('.chatbot-box');
  const closeBtn = document.querySelector('.chatbot-close');
  const sendBtn = document.querySelector('.chatbot-send');
  const inputEl = document.querySelector('.chatbot-input');
  const messagesContainer = document.querySelector('.chatbot-messages');
  
  if (!floatingBtn || !chatbotBox || !closeBtn || !sendBtn || !inputEl || !messagesContainer) return;
  
  // Toggle chatbot box
  floatingBtn.addEventListener('click', () => {
    chatbotBox.classList.toggle('active');
    if (chatbotBox.classList.contains('active')) {
      inputEl.focus();
    }
  });
  
  closeBtn.addEventListener('click', () => {
    chatbotBox.classList.remove('active');
  });
  
  // Add Message Handler
  function appendMessage(text, sender) {
    const msg = document.createElement('div');
    msg.classList.add('chat-msg', sender);
    msg.textContent = text;
    messagesContainer.appendChild(msg);
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
  
  // Generate mock premium bot response
  function getBotResponse(userMsg) {
    const query = userMsg.toLowerCase();
    
    if (query.includes('bridal') || query.includes('wedding')) {
      return "For brides, we offer custom airbrush & HD makeup trials, skin consultations, and on-location makeovers. Would you like to check our special 'Royal HD Bridal' packages on the Services page?";
    }
    if (query.includes('price') || query.includes('cost') || query.includes('charges')) {
      return "Our luxury makeovers start from ₹15,000 for Party Glam and ₹45,000 for Signature Bridal Makeovers. For detailed rates, please view our Bridal Makeover / Academy pages!";
    }
    if (query.includes('academy') || query.includes('course') || query.includes('learn') || query.includes('class')) {
      return "Our Academy offers Certified Masterclasses (3-Week and 3-Month Pro Courses) with complete hand-holding. Check the Academy page to fill out the enrollment form.";
    }
    if (query.includes('book') || query.includes('appointment') || query.includes('contact')) {
      return "You can book directly via the 'Book Appointment' button, our Contact Page form, or directly on WhatsApp at +91 99999 99999.";
    }
    if (query.includes('location') || query.includes('address') || query.includes('where')) {
      return "Our luxury makeup studio is located at Bandra West, Mumbai. We also travel globally for premium bridal makeovers.";
    }
    
    return "Thank you for reaching out to Makeup by Ruchika. How can I assist you with your luxury bridal makeover or professional academy training today?";
  }
  
  function handleSendMessage() {
    const text = inputEl.value.trim();
    if (!text) return;
    
    appendMessage(text, 'user');
    inputEl.value = '';
    
    // Simulate luxury response lag
    setTimeout(() => {
      const response = getBotResponse(text);
      appendMessage(response, 'bot');
    }, 800);
  }
  
  sendBtn.addEventListener('click', handleSendMessage);
  inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  });
}

/* ==========================================
   Newsletter Popup Module
   ========================================== */
function initNewsletterPopup() {
  const overlay = document.querySelector('.popup-overlay');
  const closeBtn = document.querySelector('.popup-close');
  const form = document.querySelector('.popup-form');
  
  if (!overlay || !closeBtn) return;
  
  // Check session storage to avoid annoying user repeatedly
  const isSubscribedOrClosed = sessionStorage.getItem('newsletter_viewed');
  
  if (!isSubscribedOrClosed) {
    // Show popup 5 seconds after load
    window.addEventListener('site-loaded', () => {
      setTimeout(() => {
        overlay.classList.add('active');
      }, 5000);
    });
  }
  
  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
    sessionStorage.setItem('newsletter_viewed', 'true');
  });
  
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      sessionStorage.setItem('newsletter_viewed', 'true');
    }
  });
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('.popup-input');
      if (emailInput && emailInput.value) {
        // Mocking successful newsletter subscription
        const originalContent = form.innerHTML;
        form.innerHTML = `<p style="color: var(--color-rose-gold); font-size: 1.1rem; padding: 1rem 0;">Thank you! You are now on our VIP beauty list.</p>`;
        sessionStorage.setItem('newsletter_viewed', 'true');
        
        setTimeout(() => {
          overlay.classList.remove('active');
        }, 2000);
      }
    });
  }
}

/* ==========================================
   Dynamic Count-Up Scroll Animations
   ========================================== */
function initScrollCounters() {
  const counters = document.querySelectorAll('.stat-count');
  if (counters.length === 0) return;
  
  const options = {
    threshold: 0.8,
    rootMargin: '0px'
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const countTo = parseInt(target.getAttribute('data-count'), 10);
        let currentCount = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / countTo));
        
        const timer = setInterval(() => {
          currentCount += 1;
          target.textContent = currentCount;
          if (currentCount >= countTo) {
            target.textContent = countTo + (target.getAttribute('data-suffix') || '');
            clearInterval(timer);
          }
        }, stepTime);
        
        observer.unobserve(target);
      }
    });
  }, options);
  
  counters.forEach(counter => {
    observer.observe(counter);
  });
}
