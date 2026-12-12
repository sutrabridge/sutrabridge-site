import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Services } from './components/Services.jsx';
import { WorkflowExplorer } from './components/WorkflowExplorer.jsx';
import { Industries } from './components/Industries.jsx';
import { ConceptDemos } from './components/ConceptDemos.jsx';
import { Approach } from './components/Approach.jsx';
import { Mission } from './components/Mission.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';
import { usePointerMotion } from './hooks/usePointerMotion.js';

export function App({ initialYear }) {
  const [year, setYear] = useState(initialYear);
  const main = useRef(null);
  const aura = useRef(null);
  usePointerMotion(main, aura);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main ref={main} id="main-content" tabIndex={-1}>
        <div ref={aura} className="site-aura" aria-hidden="true" />
        <Hero />
        <Services />
        <WorkflowExplorer />
        <Industries />
        <ConceptDemos />
        <Approach />
        <Mission />
        <Contact />
      </main>
      <Footer year={year} />
    </>
  );
}
