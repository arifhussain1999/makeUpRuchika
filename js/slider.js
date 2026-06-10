/* 
================================================================
LUXURY MAKEUP BRAND WEBSITE — CAROUSELS & INTERACTIVE SLIDERS
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Swipers
  initTestimonialSlider();
  initCourseSlider();
  
  // Initialize Interactive Before/After Comparisons
  initBeforeAfterSliders();
});

/* ==========================================
   Swiper.js Testimonials Carousel
   ========================================== */
function initTestimonialSlider() {
  if (typeof Swiper === 'undefined') return;

  const testimonialSwiper = new Swiper('.testimonial-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    speed: 800,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      }
    }
  });
}

/* ==========================================
   Swiper.js Courses Carousel
   ========================================== */
function initCourseSlider() {
  if (typeof Swiper === 'undefined') return;

  const courseSwiper = new Swiper('.course-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    speed: 800,
    pagination: {
      el: '.course-pagination',
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      }
    }
  });
}

/* ==========================================
   Interactive Before/After Image Clip Slider
   ========================================== */
function initBeforeAfterSliders() {
  const sliders = document.querySelectorAll('.ba-slider');
  
  sliders.forEach(slider => {
    const afterImg = slider.querySelector('.ba-after');
    const handle = slider.querySelector('.ba-handle');
    
    if (!afterImg || !handle) return;
    
    let isDragging = false;
    
    function move(clientX) {
      const rect = slider.getBoundingClientRect();
      const x = clientX - rect.left;
      let percentage = (x / rect.width) * 100;
      
      // Clamp percentage between 0 and 100
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;
      
      // Set width of the After image clip path / width
      afterImg.style.width = percentage + '%';
      
      // Move handle
      handle.style.left = percentage + '%';
    }
    
    // Mouse Event Listeners
    slider.addEventListener('mousedown', (e) => {
      isDragging = true;
      move(e.clientX);
    });
    
    window.addEventListener('mouseup', () => {
      isDragging = false;
    });
    
    slider.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      // Wrap in requestAnimationFrame for rendering optimization
      requestAnimationFrame(() => {
        move(e.clientX);
      });
    });
    
    // Touch Event Listeners (Mobile Friendly)
    slider.addEventListener('touchstart', (e) => {
      isDragging = true;
      move(e.touches[0].clientX);
    });
    
    window.addEventListener('touchend', () => {
      isDragging = false;
    });
    
    slider.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      requestAnimationFrame(() => {
        move(e.touches[0].clientX);
      });
    });
  });
}
