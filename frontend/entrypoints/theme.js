/**
 * Theme Main JavaScript Entry Point
 * Đây là file chính được load cho toàn bộ theme
 */

import { initLenis } from '@/utils/lenis-init.js';

// Import CSS
import './theme.scss';

/**
 * Main theme initialization
 */
function initTheme() {
  console.log('🎱 Kyperus Billiards Theme initialized');

  // Initialize Lenis smooth scroll cho toàn bộ theme
  initLenis();

  // Add lenis class to html element
  document.documentElement.classList.add('lenis');

  // Các initialization khác có thể thêm vào đây
  // Example: initNavigation(), initProductForms(), etc.
}

// Wait for DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTheme);
} else {
  initTheme();
}

// Hot Module Replacement (HMR) cho development
if (import.meta.hot) {
  import.meta.hot.accept();
}
