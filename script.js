const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const setMenuOpen = (open) => {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
};

toggle.addEventListener('click', () => {
  setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  setMenuOpen(false);
}));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    toggle.focus();
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

// The industry selector preserves its anchors when JavaScript is unavailable.
const canHover = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const matrix = document.querySelector('.industry-matrix');
if (matrix) {
  const nav = matrix.querySelector('.industry-nav');
  const tabs = [...nav.querySelectorAll('a[href^="#"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));
  if (tabs.length && panels.every(Boolean)) {
    nav.setAttribute('role', 'tablist');
    const select = (active) => {
      tabs.forEach((tab, i) => {
        const selected = i === active;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[i].hidden = !selected;
      });
    };
    tabs.forEach((tab, i) => {
      tab.id = 'industry-tab-' + (i + 1);
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[i].id);
      panels[i].setAttribute('role', 'tabpanel');
      panels[i].setAttribute('aria-labelledby', tab.id);
      panels[i].tabIndex = 0;
      tab.addEventListener('pointerenter', (event) => {
        if (canHover.matches && event.pointerType === 'mouse') select(i);
      });
      tab.addEventListener('click', (event) => {
        event.preventDefault();
        select(i);
      });
      tab.addEventListener('keydown', (event) => {
        let next;
        switch (event.key) {
          case 'ArrowRight': next = (i + 1) % tabs.length; break;
          case 'ArrowLeft': next = (i + tabs.length - 1) % tabs.length; break;
          case 'Home': next = 0; break;
          case 'End': next = tabs.length - 1; break;
          case ' ': case 'Enter': next = i; break;
          default: return;
        }
        event.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });
    matrix.classList.add('is-enhanced');
    const incoming = tabs.findIndex((tab) => tab.hash === window.location.hash);
    select(incoming < 0 ? 0 : incoming);
  }
}
const aura = document.querySelector('.site-aura');
if (aura) {
  let frame = 0, x = 65, y = 20;
  document.addEventListener('pointermove', (event) => {
    if (!canHover.matches || reducedMotion.matches || event.pointerType !== 'mouse') return;
    x = 100 * event.clientX / window.innerWidth;
    y = 100 * event.clientY / window.innerHeight;
    if (!frame) frame = requestAnimationFrame(() => {
      aura.style.setProperty('--site-x', x.toFixed(1) + '%');
      aura.style.setProperty('--site-y', y.toFixed(1) + '%');
      frame = 0;
    });
  }, { passive: true });
}

// Move the art and light, not the hit area. Stop at rest and honor live preference changes.
document.querySelectorAll('[data-gravity]').forEach((scene) => {
  let x = 0, y = 0, toX = 0, toY = 0, frame = 0;
  const draw = () => {
    scene.style.setProperty('--pointer-x', x.toFixed(3));
    scene.style.setProperty('--pointer-y', y.toFixed(3));
    scene.style.setProperty('--spot-x', (50 + x * 38).toFixed(1) + '%');
    scene.style.setProperty('--spot-y', (50 + y * 38).toFixed(1) + '%');
  };
  const step = () => {
    x += (toX - x) * .15;
    y += (toY - y) * .15;
    const moving = Math.abs(toX - x) + Math.abs(toY - y) > .004;
    if (!moving) { x = toX; y = toY; }
    draw();
    frame = moving ? requestAnimationFrame(step) : 0;
  };
  const update = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };
  const reset = () => {
    toX = 0;
    toY = 0;
    if (reducedMotion.matches || !canHover.matches) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      x = 0;
      y = 0;
      draw();
    } else { update(); }
  };
  scene.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || !canHover.matches || event.pointerType !== 'mouse') return;
    const box = scene.getBoundingClientRect();
    const clamp = (value) => Math.max(-1, Math.min(1, value));
    toX = clamp(((event.clientX - box.left) / box.width) * 2 - 1);
    toY = clamp(((event.clientY - box.top) / box.height) * 2 - 1);
    update();
  });
  scene.addEventListener('pointerleave', reset);
  scene.addEventListener('pointercancel', reset);
  reducedMotion.addEventListener('change', reset);
  canHover.addEventListener('change', reset);
});
