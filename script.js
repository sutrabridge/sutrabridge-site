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

// Keep the links and all examples readable if JavaScript is unavailable.
const canHover = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('[data-explorer]').forEach((explorer) => {
  const nodes = [...explorer.querySelectorAll('[data-orbit-node]')];
  const details = nodes.map((node) => document.getElementById(node.hash.slice(1)));
  if (details.some((detail) => !detail)) return;

  let pinned = null;
  const show = (active) => {
    nodes.forEach((node, index) => {
      const selected = node === active;
      node.setAttribute('aria-expanded', String(selected));
      details[index].hidden = !selected;
    });
  };
  explorer.classList.add('is-enhanced');
  nodes.forEach((node, index) => {
    node.setAttribute('role', 'button');
    node.setAttribute('aria-controls', details[index].id);
    node.addEventListener('pointerenter', (event) => {
      if (canHover.matches && event.pointerType === 'mouse') show(node);
    });
    node.addEventListener('focus', () => {
      if (node.matches(':focus-visible')) show(node);
    });
    node.addEventListener('click', (event) => {
      event.preventDefault();
      pinned = pinned === node ? null : node;
      show(pinned);
    });
    node.addEventListener('keydown', (event) => {
      if (event.key === ' ') {
        event.preventDefault();
        node.click();
      }
    });
  });
  explorer.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && pinned) show(pinned);
  });
  explorer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      pinned = null;
      show(null);
    }
  });
  explorer.addEventListener('focusout', (event) => {
    if (pinned && !explorer.contains(event.relatedTarget)) show(pinned);
  });
  show(nodes[0]);
});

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
