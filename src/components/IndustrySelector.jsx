import { useEffect, useRef, useState } from 'react';

export function IndustrySelector({ industries }) {
  // The pre-rendered page has real sector anchors and no hidden panels.
  const [active, setActive] = useState(null);
  const tabs = useRef([]);
  const pointer = useRef(null);

  useEffect(() => {
    pointer.current = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    const findSector = () => industries.findIndex(({ id }) => `#${id}` === window.location.hash);
    const initial = findSector();
    setActive(initial < 0 ? 0 : initial);
    const syncHash = () => {
      const next = findSector();
      if (next >= 0) setActive(next);
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [industries]);

  const enhanced = active !== null;
  const tabId = (index) => `industry-tab-${index + 1}`;
  function onTabKey(event, index) {
    const { key } = event;
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End', ' ', 'Enter'].includes(key)) return;
    const count = industries.length;
    const next = key === 'ArrowRight' ? (index + 1) % count
      : key === 'ArrowLeft' ? (index + count - 1) % count
      : key === 'Home' ? 0 : key === 'End' ? count - 1 : index;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={enhanced ? 'industry-matrix is-enhanced' : 'industry-matrix'} role="group" aria-label="Industry capabilities">
      <nav className="industry-nav" aria-label="Choose an industry" role={enhanced ? 'tablist' : undefined}>
        {industries.map(({ id, label }, index) => (
          <a key={id} href={`#${id}`} ref={(element) => { tabs.current[index] = element; }}
            id={enhanced ? tabId(index) : undefined} role={enhanced ? 'tab' : undefined}
            aria-controls={enhanced ? id : undefined} aria-selected={enhanced ? active === index : undefined}
            tabIndex={enhanced ? (active === index ? 0 : -1) : undefined}
            onPointerEnter={(event) => {
              if (pointer.current?.matches && event.pointerType === 'mouse') setActive(index);
            }}
            onClick={(event) => { event.preventDefault(); setActive(index); }}
            onKeyDown={(event) => onTabKey(event, index)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="industry-panels">
        {industries.map(({ id, content }, index) => (
          <div key={id} className="industry-panel" id={id} role={enhanced ? 'tabpanel' : undefined}
            aria-labelledby={enhanced ? tabId(index) : undefined} hidden={enhanced && active !== index}
            tabIndex={enhanced ? 0 : undefined}>
            {content}
          </div>
        ))}
      </div>
    </div>
  );
}
