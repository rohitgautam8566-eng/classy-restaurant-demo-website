import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Menu Toggle Logic
const menuToggle = document.querySelector('.menu-toggle');
const menuOverlay = document.querySelector('.menu-overlay');
const navLinks = document.querySelectorAll('.nav-links a');
const menuAnimItems = document.querySelectorAll('.menu-anim');

// Ensure links start hidden initially
gsap.set(navLinks, { y: 100, opacity: 0 });
gsap.set(menuAnimItems, { y: 50, opacity: 0 });

if (menuToggle && menuOverlay) {
  let isMenuOpen = false;

  menuToggle.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    menuToggle.classList.toggle('active');

    if (isMenuOpen) {
      gsap.to(menuOverlay, { autoAlpha: 1, duration: 0.5, ease: 'power2.inOut' });
      gsap.to(navLinks, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.2
      });
      gsap.to(menuAnimItems, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.4
      });
      lenis.stop();
    } else {
      gsap.to(navLinks, { y: -50, opacity: 0, duration: 0.3, stagger: 0.05 });
      gsap.to(menuAnimItems, { y: -30, opacity: 0, duration: 0.3, stagger: 0.05 });
      gsap.to(menuOverlay, {
        autoAlpha: 0,
        duration: 0.5,
        ease: 'power2.inOut',
        delay: 0.3,
        onComplete: () => {
          gsap.set(navLinks, { y: 100, opacity: 0 });
          gsap.set(menuAnimItems, { y: 50, opacity: 0 });
        }
      });
      lenis.start();
    }
  });
}

// Basic reveal animations
const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach((el) => {
  gsap.fromTo(el, {
    y: 50,
    opacity: 0
  }, {
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
    },
    y: 0,
    opacity: 1,
    duration: 1,
    ease: 'power3.out'
  });
});

// Staggered reveals for lists or grids
const staggerContainers = document.querySelectorAll('.stagger-container');
staggerContainers.forEach(container => {
  const items = container.querySelectorAll('.stagger-item');
  gsap.fromTo(items,
    { y: 60, opacity: 0 },
    {
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
      },
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    }
  );
});

// Add subtle Parallax to images (scale & slide)
const parallaxImages = document.querySelectorAll('.parallax-img');
parallaxImages.forEach(img => {
  gsap.fromTo(img,
    { scale: 1, y: -20 },
    {
      scrollTrigger: {
        trigger: img.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      scale: 1.05,
      y: 20,
      ease: 'none'
    }
  );
});

// Marquee Scroll Animation
const marqueeSection = document.querySelector('.footer-marquee');
if (marqueeSection) {
  const row1 = marqueeSection.querySelector('.row-1');
  const row2 = marqueeSection.querySelector('.row-2');

  if (row1 && row2) {
    gsap.fromTo(row1,
      { x: '0%' },
      {
        x: '-40%',
        ease: 'none',
        scrollTrigger: {
          trigger: marqueeSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      }
    );

    gsap.fromTo(row2,
      { x: '-40%' },
      {
        x: '0%',
        ease: 'none',
        scrollTrigger: {
          trigger: marqueeSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      }
    );
  }
}
