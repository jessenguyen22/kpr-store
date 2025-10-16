import './text-reveal.scss';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.text-reveal');

  sections.forEach((section) => {
    const title = section.querySelector('.text-reveal__title');
    const content = section.querySelector('.text-reveal__content');

    if (!title && !content) return;

    // Split text into characters for title
    if (title) {
      const chars = title.textContent.split('');
      title.innerHTML = chars.map((char) => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`).join('');

      gsap.from(title.querySelectorAll('.char'), {
        opacity: 0,
        y: 50,
        rotateX: -90,
        stagger: 0.02,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: title,
          start: 'top 80%',
          end: 'top 50%',
          toggleActions: 'play none none reverse',
        },
      });
    }

    // Reveal content with mask effect
    if (content) {
      const lines = content.querySelectorAll('p, h3, h4');

      lines.forEach((line, index) => {
        gsap.from(line, {
          opacity: 0,
          y: 30,
          clipPath: 'inset(0 0 100% 0)',
          duration: 1,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 85%',
            end: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }

    console.log('✨ Text Reveal initialized');
  });
});
