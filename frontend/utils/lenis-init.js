import Lenis from 'lenis';

/**
 * Initialize Lenis smooth scroll for the entire theme
 * Đây sẽ được gọi trong theme.js để áp dụng smooth scroll toàn bộ website
 */
export function initLenis() {
  // Tạo instance Lenis với cấu hình tối ưu
  const lenis = new Lenis({
    duration: 1.2, // Thời gian scroll (giây)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function mượt mà
    orientation: 'vertical', // Hướng scroll
    gestureOrientation: 'vertical', // Hướng gesture
    smoothWheel: true, // Smooth wheel scrolling
    wheelMultiplier: 1, // Tốc độ wheel
    smoothTouch: false, // Tắt smooth touch trên mobile để tránh lag
    touchMultiplier: 2,
    infinite: false,
  });

  // Animation frame để update Lenis
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Expose lenis globally để các component khác có thể sử dụng
  window.lenis = lenis;

  // GSAP ScrollTrigger integration (nếu sử dụng)
  // Uncomment phần này khi bạn sử dụng GSAP ScrollTrigger
  /*
  if (window.gsap && window.ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update)
    
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    
    gsap.ticker.lagSmoothing(0)
  }
  */

  console.log('✨ Lenis smooth scroll initialized');

  return lenis;
}

/**
 * Stop Lenis (useful cho modals hoặc khi cần disable scroll)
 */
export function stopLenis() {
  if (window.lenis) {
    window.lenis.stop();
  }
}

/**
 * Start Lenis lại
 */
export function startLenis() {
  if (window.lenis) {
    window.lenis.start();
  }
}

/**
 * Scroll to một element với Lenis
 * @param {string|HTMLElement} target - CSS selector hoặc element
 * @param {object} options - Options cho scrollTo
 */
export function scrollTo(target, options = {}) {
  if (window.lenis) {
    window.lenis.scrollTo(target, {
      offset: 0,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      ...options,
    });
  }
}
