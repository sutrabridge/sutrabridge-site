import { useEffect } from 'react';

export function usePointerMotion(scopeRef, auraRef) {
  useEffect(() => {
    const scope = scopeRef.current;
    const aura = auraRef.current;
    if (!scope || !aura) return;

    const canHover = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const enabled = () => canHover.matches && !reducedMotion.matches;
    const subscriptions = new AbortController();
    const { signal } = subscriptions;
    const options = { passive: true, signal };
    let pageFrame = 0;
    let pageX = 65;
    let pageY = 20;
    function resetAura() {
      if (pageFrame) cancelAnimationFrame(pageFrame);
      pageFrame = 0;
      aura.style.removeProperty('--site-x');
      aura.style.removeProperty('--site-y');
    }

    document.addEventListener('pointermove', (event) => {
      if (!enabled() || event.pointerType !== 'mouse') return;
      pageX = (100 * event.clientX / window.innerWidth);
      pageY = (100 * event.clientY / window.innerHeight);
      if (!pageFrame) pageFrame = requestAnimationFrame(() => {
        aura.style.setProperty('--site-x', pageX.toFixed(1) + '%');
        aura.style.setProperty('--site-y', pageY.toFixed(1) + '%');
        pageFrame = 0;
      });
    }, options);
    const onPreference = () => { if (!enabled()) resetAura(); };
    reducedMotion.addEventListener('change', onPreference, { signal });
    canHover.addEventListener('change', onPreference, { signal });

    const cleanup = [...scope.querySelectorAll('[data-gravity]')].map((scene) => {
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
      const update = () => { if (!frame) frame = requestAnimationFrame(step); };
      const cancel = () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      };
      const reset = () => {
        toX = toY = 0;
        if (enabled()) update();
        else { cancel(); x = y = 0; draw(); }
      };

      scene.addEventListener('pointermove', (event) => {
        if (!enabled() || event.pointerType !== 'mouse') return;
        const box = scene.getBoundingClientRect();
        if (!box.width || !box.height) return;
        const clamp = (value) => Math.max(-1, Math.min(1, value));
        toX = clamp(((event.clientX - box.left) / box.width) * 2 - 1);
        toY = clamp(((event.clientY - box.top) / box.height) * 2 - 1);
        update();
      }, options);
      scene.addEventListener('pointerleave', reset, options);
      scene.addEventListener('pointercancel', reset, options);
      reducedMotion.addEventListener('change', reset, { signal });
      canHover.addEventListener('change', reset, { signal });
      return cancel;
    });

    return () => {
      subscriptions.abort();
      resetAura();
      cleanup.forEach((cancel) => cancel());
    };
  }, [scopeRef, auraRef]);
}
