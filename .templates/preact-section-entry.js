// frontend/entrypoints/SECTION_NAME.js
import { h, render } from 'preact';
import { COMPONENT_NAME } from '@/components/COMPONENT_NAME.jsx';
import './SECTION_NAME.scss';

/**
 * SECTION_NAME Entry Point with Preact
 */
function initSECTION_NAME() {
  const roots = document.querySelectorAll('.SECTION_NAME-root');

  roots.forEach((root) => {
    // Get data từ data attributes
    const title = root.dataset.title || 'Default Title';
    const dataAttr = root.dataset.data;

    let data = [];
    if (dataAttr) {
      try {
        data = JSON.parse(dataAttr);
      } catch (e) {
        console.error('Failed to parse data:', e);
      }
    }

    // Render Preact component
    render(<COMPONENT_NAME title={title} data={data} />, root);
  });

  console.log('✨ SECTION_NAME component initialized');
}

// Wait for DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSECTION_NAME);
} else {
  initSECTION_NAME();
}

// HMR support
if (import.meta.hot) {
  import.meta.hot.accept();
}
