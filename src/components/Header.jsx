import { useEffect, useRef, useState } from 'react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
<header className="topbar">
    <a className="brand" href="#home" aria-label="SutraBridge Technologies home">
      <span className="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>SutraBridge <b>Technologies</b></span>
    </a>
    <button type="button" className="menu-toggle" ref={toggleRef} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation">☰</button>
    <nav className={menuOpen ? "nav-links open" : "nav-links"} id="primary-navigation" aria-label="Main navigation">
      <a onClick={closeMenu} href="#services">What we do</a>
      <a onClick={closeMenu} href="#workflow-lab">Workflow Explorer</a>
      <a onClick={closeMenu} href="#industries">Industries</a>
      <a onClick={closeMenu} href="#work">Concept Demos</a>
      <a onClick={closeMenu} href="#approach">Approach</a>
      <a onClick={closeMenu} href="#about">About</a>
      <a className="menu-contact" onClick={closeMenu} href="#contact">Discuss your workflow</a>
    </nav>
    <a className="nav-cta" onClick={closeMenu} href="#contact">Discuss your workflow</a>
  </header>
  );
}
