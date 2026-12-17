(() => {
  const gallery = document.querySelector('.gallery-page');
  if (!gallery || !('IntersectionObserver' in window)) return;

  const artworks = [...gallery.querySelectorAll('.gallery-page__artwork')];
  const desktop = window.matchMedia('(min-width: 701px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealed = new WeakSet();
  let observer;

  function reveal(artwork) {
    artwork.classList.remove('gallery-page__artwork--reveal-pending');
    artwork.classList.add('gallery-page__artwork--reveal-visible');
    revealed.add(artwork);
    observer?.unobserve(artwork);
  }

  function showAll() {
    observer?.disconnect();
    observer = undefined;
    artworks.forEach(artwork => {
      artwork.classList.remove('gallery-page__artwork--reveal-pending');
      artwork.classList.remove('gallery-page__artwork--reveal-visible');
      artwork.style.removeProperty('--reveal-delay');
    });
  }

  function prepare() {
    if (!desktop.matches || reducedMotion.matches) {
      showAll();
      return;
    }

    observer?.disconnect();
    observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach(entry => reveal(entry.target));
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    artworks.forEach((artwork, index) => {
      if (revealed.has(artwork) || getComputedStyle(artwork).display === 'none') return;
      if (artwork.getBoundingClientRect().top < window.innerHeight * 0.9) {
        revealed.add(artwork);
        artwork.classList.remove('gallery-page__artwork--reveal-pending');
        return;
      }
      artwork.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`);
      artwork.classList.add('gallery-page__artwork--reveal-pending');
      observer.observe(artwork);
    });
  }

  desktop.addEventListener('change', prepare);
  reducedMotion.addEventListener('change', prepare);
  prepare();
})();

(() => {
  const gallery = document.querySelector('.gallery-page');
  if (!gallery || gallery.classList.contains('gallery-page--parallax')) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const speedPattern = [0.13, -0.17, 0.115, -0.15, 0.18, -0.13, 0.16];
  const settings = {
    desktop: { maxTravel: 55, speedScale: 1, allowedOverlap: 16 },
    tablet: { maxTravel: 38, speedScale: 1, allowedOverlap: 10 },
    mobile: { maxTravel: 25, speedScale: 1, allowedOverlap: 6, imageSeparation: 4 },
    mobileUpper: { maxTravel: 50, speedScale: 1.8, allowedOverlap: 16 },
    headingGapFraction: 0.46,
    heightFraction: 0.3,
    imageFadeMinimumOpacity: 0.7,
  };

  const heading = gallery.querySelector('.gallery-page__heading');
  const bookingButton = gallery.querySelector('.gallery-page__cta');
  // Mobile Figma images 17 and 18 use artwork classes --18 and --21.
  const mobileImage17 = gallery.querySelector('.gallery-page__artwork--18');
  const mobileImage18 = gallery.querySelector('.gallery-page__artwork--21');
  let artworks = [];
  let galleryTop = 0;
  let headingFadeStart = 0;
  let headingFadeEnd = 0;
  let needsMeasure = true;
  let frame = 0;

  function measure() {
    const mode = window.innerWidth <= 700 ? settings.mobile
      : window.innerWidth <= 1100 ? settings.tablet : settings.desktop;
    const galleryRect = gallery.getBoundingClientRect();
    galleryTop = galleryRect.top + window.scrollY;
    const headingTop = galleryTop + heading.offsetTop;
    headingFadeStart = Math.max(galleryTop, headingTop - window.innerHeight * 0.45);
    headingFadeEnd = headingFadeStart + window.innerHeight * 0.4;
    const bookingButtonBottom = bookingButton.offsetTop + bookingButton.offsetHeight;

    const figures = [...gallery.querySelectorAll('.gallery-page__artwork')];
    const boxes = [...figures, heading]
      .filter(element => element && getComputedStyle(element).display !== 'none')
      .map(element => ({
        element,
        left: element.offsetLeft,
        top: element.offsetTop,
        width: element.offsetWidth,
        height: element.offsetHeight,
      }));

    artworks = boxes.filter(box => box.element !== heading).map(box => {
      const isAboveHeading = box.top < heading.offsetTop;
      const isMobileUpper = mode === settings.mobile && isAboveHeading;
      const travelSettings = isMobileUpper ? settings.mobileUpper : mode;
      let maxUp = Math.min(
        travelSettings.maxTravel,
        box.height * settings.heightFraction,
      );
      let maxDown = maxUp;

      for (const other of boxes) {
        if (other === box) continue;
        const horizontalOverlap = Math.min(box.left + box.width, other.left + other.width)
          - Math.max(box.left, other.left);
        if (horizontalOverlap <= 0) continue;

        const verticalGap = Math.max(
          other.top - box.top - box.height,
          box.top - other.top - other.height,
        );
        const isSeparatedPair = mode === settings.mobile && (
          (box.element === mobileImage17 && other.element === mobileImage18)
          || (box.element === mobileImage18 && other.element === mobileImage17)
        );
        if (isSeparatedPair) {
          const safeTravel = Math.max(0, verticalGap - mode.imageSeparation) / 2;
          if (box.top < other.top) maxDown = Math.min(maxDown, safeTravel);
          else maxUp = Math.min(maxUp, safeTravel);
          continue;
        }
        if (isMobileUpper) {
          if (other.element === heading) {
            maxDown = Math.min(maxDown, Math.max(0, verticalGap) + 2);
          } else {
            const safeTravel = Math.max(0, verticalGap) / 2
              + travelSettings.allowedOverlap / 2;
            if (other.top >= box.top) maxDown = Math.min(maxDown, safeTravel);
            else maxUp = Math.min(maxUp, safeTravel);
          }
        } else {
          const safeTravel = other.element === heading
            ? Math.max(0, verticalGap) * settings.headingGapFraction
            : Math.max(0, verticalGap) / 2 + mode.allowedOverlap / 2;
          maxUp = Math.min(maxUp, safeTravel);
          maxDown = Math.min(maxDown, safeTravel);
        }
      }

      const index = figures.indexOf(box.element);
      let speed = speedPattern[index % speedPattern.length] * travelSettings.speedScale;
      if (isMobileUpper && speed > 0 && maxUp > maxDown * 1.5) {
        speed = -Math.abs(speed);
      }
      const fadeStart = isAboveHeading
        ? Math.max(0, galleryTop - window.innerHeight * 0.15)
        : Math.max(galleryTop, galleryTop + box.top - window.innerHeight * 0.55);
      return {
        element: box.element,
        center: galleryTop + box.top + box.height / 2,
        fadeStart,
        fadeEnd: isAboveHeading
          ? Math.max(
            fadeStart + 1,
            galleryTop + box.top + box.height + (speed < 0 ? -maxUp : maxDown),
          )
          : Math.max(
            galleryTop + box.top + box.height - window.innerHeight * 0.15,
            fadeStart + window.innerHeight * 0.4,
          ),
        speed,
        isMobileUpper,
        maxUp: Math.max(0, maxUp),
        maxDown: Math.max(0, maxDown),
        // Artwork --06 is image 9 in the mobile Figma frame.
        buttonClearance: mode === settings.mobile
          && box.element.classList.contains('gallery-page__artwork--06')
          ? Math.max(0, box.top - bookingButtonBottom - 2)
          : null,
        previousOffset: NaN,
        previousOpacity: NaN,
      };
    });
    needsMeasure = false;
  }

  function update() {
    frame = 0;
    if (reducedMotion.matches) return;
    if (needsMeasure) measure();

    const viewportCenter = window.scrollY + window.innerHeight / 2;
    const buttonReleaseProgress = Math.max(0, Math.min(1,
      (window.scrollY - headingFadeEnd) / 100,
    ));
    for (const artwork of artworks) {
      const fadeProgress = Math.max(0, Math.min(1,
        (artwork.fadeEnd - window.scrollY) / (artwork.fadeEnd - artwork.fadeStart),
      ));
      const opacity = settings.imageFadeMinimumOpacity
        + (1 - settings.imageFadeMinimumOpacity) * fadeProgress;
      const roundedOpacity = Math.round(opacity * 1000) / 1000;
      if (roundedOpacity !== artwork.previousOpacity) {
        artwork.element.style.setProperty('--gallery-artwork-opacity', roundedOpacity);
        artwork.previousOpacity = roundedOpacity;
      }

      const availableUp = artwork.buttonClearance === null
        ? artwork.maxUp
        : artwork.buttonClearance
          + (artwork.maxUp - artwork.buttonClearance) * buttonReleaseProgress;
      const offset = Math.max(-availableUp, Math.min(
        artwork.maxDown,
        (artwork.isMobileUpper ? window.scrollY : viewportCenter - artwork.center)
          * artwork.speed,
      ));
      const roundedOffset = Math.round(offset * 10) / 10;
      if (roundedOffset === artwork.previousOffset) continue;
      artwork.element.style.setProperty('--parallax-y', `${roundedOffset}px`);
      artwork.previousOffset = roundedOffset;
    }
    const headingOpacity = Math.max(0, Math.min(1,
      (headingFadeEnd - window.scrollY) / (headingFadeEnd - headingFadeStart),
    ));
    gallery.style.setProperty('--gallery-heading-opacity', headingOpacity.toFixed(3));
    gallery.classList.add('gallery-page--parallax');
  }

  function requestUpdate() {
    if (!frame && !reducedMotion.matches) frame = window.requestAnimationFrame(update);
  }

  function remeasure() {
    needsMeasure = true;
    requestUpdate();
  }

  function onMotionChange() {
    if (reducedMotion.matches) {
      window.cancelAnimationFrame(frame);
      frame = 0;
      gallery.classList.remove('gallery-page--parallax');
      gallery.style.removeProperty('--gallery-heading-opacity');
      gallery.querySelectorAll('.gallery-page__artwork').forEach(artwork => {
        artwork.style.removeProperty('--parallax-y');
        artwork.style.removeProperty('--gallery-artwork-opacity');
      });
      needsMeasure = true;
      return;
    }
    remeasure();
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', remeasure);
  window.addEventListener('load', remeasure, { once: true });
  document.fonts?.ready.then(remeasure);
  new ResizeObserver(remeasure).observe(gallery);
  reducedMotion.addEventListener('change', onMotionChange);
  requestUpdate();
})();
