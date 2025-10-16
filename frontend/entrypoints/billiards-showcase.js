/**
 * Billiards Showcase Entry Point
 * Đây là entry point riêng cho BilliardsShowcase component
 * Sẽ được load chỉ trong section billiards-showcase
 */

import { h, render } from 'preact';
import { BilliardsShowcase } from '@/components/BilliardsShowcase.jsx';

/**
 * Initialize Billiards Showcase component
 * Tìm tất cả các element có class .billiards-showcase-root và render component
 */
function initBilliardsShowcase() {
  const roots = document.querySelectorAll('.billiards-showcase-root');

  roots.forEach((root) => {
    // Get data từ data attributes
    const title = root.dataset.title || 'Premium Billiard Cues';
    const productsData = root.dataset.products;

    let products = [];
    if (productsData) {
      try {
        products = JSON.parse(productsData);
      } catch (e) {
        console.error('Failed to parse products data:', e);
      }
    }

    // Render Preact component
    render(<BilliardsShowcase title={title} products={products} />, root);
  });

  console.log('🎱 Billiards Showcase component initialized');
}

// Wait for DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBilliardsShowcase);
} else {
  initBilliardsShowcase();
}

// HMR support
if (import.meta.hot) {
  import.meta.hot.accept();
}
