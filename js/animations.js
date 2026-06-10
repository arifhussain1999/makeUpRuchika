/* 
================================================================
LUXURY MAKEUP BRAND WEBSITE — GSAP & AOS ANIMATION DRIVER
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // Wait for loader to finish before launching animations
  window.addEventListener('site-loaded', () => {
    initGSAPScrollTrigger();
    initMagneticButtons();
    initAOS();
  });
});

/* ==========================================
   GSAP & ScrollTrigger Core Animations
   ========================================== */
function initGSAPScrollTrigger() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('GSAP or ScrollTrigger is not loaded.');
    return;
  }

  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // Parallax Hero Effect
  const parallaxHeros = document.querySelectorAll('.hero-parallax-container');
  parallaxHeros.forEach(hero => {
    const bg = hero.querySelector('.parallax-bg');
    if (bg) {
      gsap.to(bg, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
  });

  // Staggered Title Text Reveal
  const textStaggerTitles = document.querySelectorAll('.text-reveal-stagger');
  textStaggerTitles.forEach(title => {
    // Split text into letters or words for premium reveal
    const text = title.textContent.trim();
    title.innerHTML = '';
    
    // Split by character
    [...text].forEach(char => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char; // Non-breaking space
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateY(30px)';
      title.appendChild(span);
    });

    gsap.to(title.querySelectorAll('span'), {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.04,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: title,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Fade In Up Scroll Reveal Elements (for items not using AOS)
  const fadeUpItems = document.querySelectorAll('.gsap-reveal-up');
  fadeUpItems.forEach(item => {
    gsap.fromTo(item, 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Luxury Image Zoom reveals
  const zoomReveals = document.querySelectorAll('.img-zoom-reveal');
  zoomReveals.forEach(wrapper => {
    const img = wrapper.querySelector('img');
    if (!img) return;

    gsap.fromTo(img,
      { scale: 1.25 },
      {
        scale: 1,
        duration: 1.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  });
}

/* ==========================================
   Magnetic Buttons Mouse Tracking Effect
   ========================================== */
function initMagneticButtons() {
  const magnets = document.querySelectorAll('.magnetic-wrap');
  
  if (magnets.length === 0 || typeof gsap === 'undefined') return;

  magnets.forEach(magnet => {
    const btn = magnet.querySelector('.btn');
    if (!btn) return;

    magnet.addEventListener('mousemove', (e) => {
      const rect = magnet.getBoundingClientRect();
      // Calculate cursor position relative to the center of the magnetic wrap
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      
      // Pull button towards the cursor (max 25px offset)
      gsap.to(btn, {
        x: relX * 0.45,
        y: relY * 0.45,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    magnet.addEventListener('mouseleave', () => {
      // Ease button back to its origin
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });
}

/* ==========================================
   AOS (Animate On Scroll) Configuration
   ========================================== */
function initAOS() {
  if (typeof AOS === 'undefined') return;
  
  AOS.init({
    duration: 1000,
    easing: 'ease-out-cubic',
    once: true,
    offset: 120,
    delay: 50,
  });
}
