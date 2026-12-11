// AI Academy — Aniq 4 turdagi animatsiya tizimi (GSAP + ScrollTrigger):
// 1. FADE IN / FADE OUT
// 2. SLIDE ANIMATION (top, bottom, left, right)
// 3. 3D ANIMATION (interaktiv 3D perspektiv egilish)
// 4. PARALLAX ANIMATION (ko'p qatlamli parallax skroll)

window.AIAnimations = (function () {
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasGSAP = () => typeof window.gsap !== 'undefined';
  const hasScrollTrigger = () => typeof window.ScrollTrigger !== 'undefined';

  let activeParallaxCleanup = null;

  function registerPlugins() {
    if (hasGSAP() && hasScrollTrigger()) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
  }

  // =========================================================================
  // 1. FADE IN / FADE OUT
  // =========================================================================
  function fadeIn(element, { duration = 0.38, delay = 0, display = null, onComplete = null } = {}) {
    if (!element) return;
    if (display) element.style.display = display;

    if (prefersReducedMotion() || !hasGSAP()) {
      element.style.opacity = '1';
      element.style.visibility = 'visible';
      if (onComplete) onComplete();
      return;
    }

    window.gsap.killTweensOf(element);
    window.gsap.fromTo(
      element,
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration,
        delay,
        ease: 'power2.out',
        clearProps: 'visibility',
        onComplete
      }
    );
  }

  function fadeOut(element, { duration = 0.25, hideDisplay = true, onComplete = null } = {}) {
    if (!element) {
      if (onComplete) onComplete();
      return;
    }

    if (prefersReducedMotion() || !hasGSAP()) {
      element.style.opacity = '0';
      if (hideDisplay) element.style.display = 'none';
      if (onComplete) onComplete();
      return;
    }

    window.gsap.killTweensOf(element);
    window.gsap.to(element, {
      autoAlpha: 0,
      duration,
      ease: 'power2.in',
      onComplete: () => {
        if (hideDisplay) element.style.display = 'none';
        if (onComplete) onComplete();
      }
    });
  }

  // =========================================================================
  // 2. SLIDE ANIMATION (top, bottom, left, right)
  // =========================================================================
  function getSlideOffset(direction, distance) {
    switch (direction) {
      case 'top':
        return { x: 0, y: -distance };
      case 'bottom':
        return { x: 0, y: distance };
      case 'left':
        return { x: -distance, y: 0 };
      case 'right':
        return { x: distance, y: 0 };
      default:
        return { x: 0, y: distance };
    }
  }

  function slideIn(element, { direction = 'bottom', distance = 36, duration = 0.52, delay = 0, onComplete = null } = {}) {
    if (!element) return;
    if (prefersReducedMotion() || !hasGSAP()) {
      element.style.opacity = '1';
      element.style.transform = 'none';
      if (onComplete) onComplete();
      return;
    }

    const offset = getSlideOffset(direction, distance);
    window.gsap.fromTo(
      element,
      { autoAlpha: 0, x: offset.x, y: offset.y },
      {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,visibility',
        onComplete
      }
    );
  }

  function slideOut(element, { direction = 'right', distance = 36, duration = 0.28, hideDisplay = true, onComplete = null } = {}) {
    if (!element) {
      if (onComplete) onComplete();
      return;
    }
    if (prefersReducedMotion() || !hasGSAP()) {
      element.style.opacity = '0';
      if (hideDisplay) element.style.display = 'none';
      if (onComplete) onComplete();
      return;
    }

    const offset = getSlideOffset(direction, distance);
    window.gsap.to(element, {
      autoAlpha: 0,
      x: offset.x,
      y: offset.y,
      duration,
      ease: 'power2.in',
      onComplete: () => {
        if (hideDisplay) element.style.display = 'none';
        window.gsap.set(element, { x: 0, y: 0 });
        if (onComplete) onComplete();
      }
    });
  }

  // =========================================================================
  // 3. 3D ANIMATION (Interactive 3D Tilt & Perspective)
  // =========================================================================
  function init3DTilt(scope = document) {
    if (prefersReducedMotion()) return;
    const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const cards = scope.querySelectorAll('.tilt-card:not([data-tilt-bound="true"])');
    cards.forEach((card) => {
      card.setAttribute('data-tilt-bound', 'true');
      const maxTilt = parseFloat(card.getAttribute('data-tilt-max') || '9');
      const scale = parseFloat(card.getAttribute('data-tilt-scale') || '1.018');
      let rafId = null;

      let glare = card.querySelector('.tilt-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'tilt-glare';
        card.appendChild(glare);
      }

      const onMouseMove = (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;
        const rotateY = (relX - 0.5) * (maxTilt * 2);
        const rotateX = (0.5 - relY) * (maxTilt * 2);

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          card.classList.add('is-tilting');
          card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
          card.style.setProperty('--glare-x', `${(relX * 100).toFixed(1)}%`);
          card.style.setProperty('--glare-y', `${(relY * 100).toFixed(1)}%`);
        });
      };

      const onMouseLeave = () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.classList.remove('is-tilting');
        card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      };

      card.addEventListener('mousemove', onMouseMove, { passive: true });
      card.addEventListener('mouseleave', onMouseLeave, { passive: true });
    });
  }

  // =========================================================================
  // 4. PARALLAX ANIMATION (Multi-layer Scroll & Depth Parallax)
  // =========================================================================
  function initParallax(scope = document) {
    if (activeParallaxCleanup) {
      activeParallaxCleanup();
      activeParallaxCleanup = null;
    }

    if (prefersReducedMotion() || !hasGSAP()) return;
    registerPlugins();

    // Scroll-based multi-layer parallax
    if (hasScrollTrigger()) {
      const layers = scope.querySelectorAll('.parallax-layer[data-parallax-speed]');
      layers.forEach((layer) => {
        const speed = parseFloat(layer.getAttribute('data-parallax-speed') || '0.2');
        const yMove = speed * 140;
        window.gsap.fromTo(
          layer,
          { y: -yMove * 0.4 },
          {
            y: yMove,
            ease: 'none',
            scrollTrigger: {
              trigger: layer.closest('section') || document.body,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7
            }
          }
        );
      });
    }

    // Subtle pointer depth parallax for Hero background & foreground layers
    const heroSection = scope.querySelector('#heroSection');
    const depthLayers = scope.querySelectorAll('.hero-depth-layer[data-depth]');
    if (heroSection && depthLayers.length) {
      let rafId = null;
      const onMove = (e) => {
        const rect = heroSection.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          depthLayers.forEach((el) => {
            const depth = parseFloat(el.getAttribute('data-depth') || '20');
            window.gsap.to(el, {
              x: nx * depth,
              y: ny * depth,
              duration: 0.6,
              ease: 'power2.out',
              overwrite: 'auto'
            });
          });
        });
      };

      const onLeave = () => {
        depthLayers.forEach((el) => {
          window.gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'power2.out', overwrite: 'auto' });
        });
      };

      heroSection.addEventListener('mousemove', onMove, { passive: true });
      heroSection.addEventListener('mouseleave', onLeave, { passive: true });

      activeParallaxCleanup = () => {
        heroSection.removeEventListener('mousemove', onMove);
        heroSection.removeEventListener('mouseleave', onLeave);
      };
    }
  }

  // =========================================================================
  // Scroll-Reveals for Active View (Fade + Slide)
  // =========================================================================
  function initScrollReveals(scope = document) {
    if (prefersReducedMotion() || !hasGSAP()) return;
    registerPlugins();

    if (hasScrollTrigger()) {
      window.ScrollTrigger.getAll().forEach((st) => st.kill());
    }

    // Hero & visible above-the-fold immediate slide animations
    const immediateSlides = scope.querySelectorAll('[data-slide-immediate]');
    immediateSlides.forEach((el) => {
      const dir = el.getAttribute('data-slide') || 'bottom';
      const delay = parseFloat(el.getAttribute('data-delay') || '0');
      slideIn(el, { direction: dir, distance: 34, duration: 0.6, delay });
    });

    // Scroll-triggered Slide animations (from top, bottom, left, right)
    const slideTargets = scope.querySelectorAll('.anim-slide:not([data-slide-immediate])');
    slideTargets.forEach((el) => {
      const dir = el.getAttribute('data-slide') || 'bottom';
      const delay = parseFloat(el.getAttribute('data-delay') || '0');
      const offset = getSlideOffset(dir, 32);

      if (hasScrollTrigger()) {
        window.gsap.fromTo(
          el,
          { autoAlpha: 0, x: offset.x, y: offset.y },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 0.55,
            delay,
            ease: 'power3.out',
            clearProps: 'transform,visibility',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true
            }
          }
        );
      } else {
        slideIn(el, { direction: dir, delay });
      }
    });

    // Scroll-triggered Fade animations
    const fadeTargets = scope.querySelectorAll('.anim-fade');
    fadeTargets.forEach((el) => {
      const delay = parseFloat(el.getAttribute('data-delay') || '0');
      if (hasScrollTrigger()) {
        window.gsap.fromTo(
          el,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.5,
            delay,
            ease: 'power2.out',
            clearProps: 'visibility',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true
            }
          }
        );
      } else {
        fadeIn(el, { delay });
      }
    });
  }

  function refreshActiveView(container = document, { animateReveals = true } = {}) {
    if (animateReveals) {
      initScrollReveals(container);
      initParallax(container);
    }
    init3DTilt(container);
    if (hasScrollTrigger()) {
      window.ScrollTrigger.refresh();
    }
  }

  return {
    fadeIn,
    fadeOut,
    slideIn,
    slideOut,
    init3DTilt,
    initParallax,
    refreshActiveView
  };
})();
