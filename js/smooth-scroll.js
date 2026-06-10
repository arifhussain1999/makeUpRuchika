/* 
================================================================
LUXURY MAKEUP BRAND WEBSITE — LENIS SMOOTH SCROLL INTEGRATION
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // Initialize smooth scrolling after loader finishes
  window.addEventListener('site-loaded', () => {
    initSmoothScroll();
  });
});

function initSmoothScroll() {
  if (typeof Lenis === 'undefined') {
    console.warn('Lenis smooth scrolling library is not loaded.');
    return;
  }

  // Initialize Lenis
  const lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // premium easing curve
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.1,
    smoothTouch: false,
    touchMultiplier: 1.5,
    infinite: false,
  });

  // Animation frame updater loop
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Connect Lenis scroll updates to GSAP ScrollTrigger
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    // Match GSAP ticker timing to Lenis raf
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Disable lag smoothing to prevent visual desyncs
    gsap.ticker.lagSmoothing(0);
  }

  // Store globally
  window.lenisInstance = lenis;
}
