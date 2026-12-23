import { Link } from 'react-router-dom';
import React, { useLayoutEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroRibbonCanvas from './HeroRibbonCanvas';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const words = ['Cyber', 'Security', 'Club'];

function renderLetters(text) {
  return Array.from(text, (letter, index) => (
    <span className="hero-letter" key={index}>{letter}</span>
  ));
}

function enableHoverRipple(scene) {
  const halves = Array.from(scene.querySelectorAll('.hero-half'));
  const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
  let frame = null;
  let pointerX;
  let pointerY;
  let active = new Set();

  function reset() {
    cancelAnimationFrame(frame);
    frame = null;
    for (const letter of active) letter.style.removeProperty('transform');
    active.clear();
  }

  function update() {
    frame = null;
    // Measure the unwarped boxes first so the moving letters never chase themselves.
    const transforms = new Map();
    for (const half of halves) {
      const { left, top, height } = half.getBoundingClientRect();
      if (!height) continue;
      const dy = (top + height / 2 - pointerY) / height;
      for (const letter of half.children) {
        const dx = (left + letter.offsetLeft + letter.offsetWidth / 2 - pointerX) / height;
        const weight = Math.exp(-2.4 * (dx * dx + dy * dy));
        if (weight < 0.015) continue;
        const x = dx * weight * height * 0.24;
        const y = (dy - 0.24) * weight * height * 0.27;
        const skew = -dx * weight * 30;
        transforms.set(letter, `translate3d(${x}px, ${y}px, 0) skewX(${skew}deg) scaleY(${1 + weight * 0.26})`);
      }
    }
    for (const letter of active) {
      if (!transforms.has(letter)) letter.style.removeProperty('transform');
    }
    for (const [letter, transform] of transforms) letter.style.transform = transform;
    active = new Set(transforms.keys());
  }

  function move(event) {
    if (!hover.matches || event.pointerType === 'touch' || window.scrollY > 0) return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (frame === null) frame = requestAnimationFrame(update);
  }

  scene.addEventListener('pointermove', move);
  scene.addEventListener('pointerleave', reset);
  scene.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('scroll', reset, { passive: true });
  return () => {
    reset();
    scene.removeEventListener('pointermove', move);
    scene.removeEventListener('pointerleave', reset);
    scene.removeEventListener('pointercancel', reset);
    window.removeEventListener('blur', reset);
    window.removeEventListener('scroll', reset);
  };
}

export default function HeroSection({ onOpenModal }) {
  const hero = useRef(null);

  useLayoutEffect(() => {
    const section = hero.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const stage = section.querySelector('.hero-stage');
      const halves = section.querySelectorAll('.hero-half');
      const artwork = section.querySelector('.hero-artwork');
      const split = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + (section.offsetHeight - stage.offsetHeight),
          scrub: true,
          invalidateOnRefresh: true
        }
      });

      // The split is the final frame. Scrolling back up reverses the timeline.
      halves.forEach((half, index) => {
        const side = index % 2 === 0 ? -1 : 1;
        const row = Math.floor(index / 2);
        const travel = [0.36, 0.425, 0.38][row];
        const delay = [0.055, 0, 0.095][row];
        split.to(half, {
          x: () => side * stage.clientWidth * travel,
          y: () => (row - 1) * stage.clientHeight * 0.045,
          rotation: side * (row - 1) * 7,
          opacity: 0.23,
          scale: 0.82,
          duration: 0.38,
          ease: 'power2.inOut'
        }, delay);
      });

      split.fromTo(artwork,
        { scale: 0.45, rotation: -25, autoAlpha: 0 },
        {
          scale: 1, rotation: 0, autoAlpha: 1, duration: 0.36, ease: 'power2.out',
          onStart: () => artwork.dispatchEvent(new Event('ribbon-show')),
          onReverseComplete: () => artwork.dispatchEvent(new Event('ribbon-hide'))
        },
        0.12
      );
      return enableHoverRipple(section.querySelector('.hero-scene'));
    });
    return () => media.revert();
  }, []);

  return (
    <section className="scroll-hero" id="hero" ref={hero}>
      <div className="hero-stage">
        <p className="hero-campus">Nirma University</p>
        <div className="hero-scene">
          <div className="hero-artwork"><HeroRibbonCanvas /></div>
          <h1 className="hero-headline" aria-label="Cyber Security Club">
            {words.map(word => (
              <span className="hero-word" key={word} aria-hidden="true">
                <span className="hero-half">{renderLetters(word.slice(0, Math.ceil(word.length / 2)))}</span>
                <span className="hero-half">{renderLetters(word.slice(Math.ceil(word.length / 2)))}</span>
              </span>
            ))}
          </h1>
        </div>
        <div className="hero-foot">
          <p className="hero-description">
            A student-run cybersecurity club for hands-on labs, Capture the Flag competitions, and security research.
          </p>
          <div className="hero-actions">
            <Link to="/what-we-do" className="cyber-btn cyber-btn-primary">
              What we do <ArrowDown size={17} aria-hidden="true" />
            </Link>
            <button className="cyber-btn cyber-btn-secondary" onClick={onOpenModal}>
              Join the team <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
