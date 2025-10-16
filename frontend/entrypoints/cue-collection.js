import './cue-collection.scss';
import gsap from 'gsap';

document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('.cue-collection');
  if (!section) return;

  console.log('🎱 Cue Collection initialized');

  // Simple hover animation
  const cards = section.querySelectorAll('.cue-card');
  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -10,
        scale: 1.05,
        duration: 0.3,
        ease: 'power2.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    });
  });
});
