function OrbitMark({ className = '' }) {
  return <span className={`brand-mark ${className}`.trim()} aria-hidden="true"><i /><i /><i /></span>;
}

export function Hero() {
  return (
<section className="hero wrap" id="home" data-motion-section="">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><OrbitMark className="hero-orbit-mark" /> WEB, FINANCE, ERP &amp; AI AUTOMATION</div>
        <h1>Connect your systems.<br /><em>Cut manual work.</em></h1>
        <p className="hero-lede">We build websites and online stores, connect ERP and finance systems, and automate reporting and routine admin. That gives your team more time to serve customers and make decisions.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#contact">Discuss your workflow</a>
          <a className="text-link" href="#workflow-lab">See how we solve it</a>
        </div>
      </div>
      <nav className="orbit-explorer studio-orbit" aria-label="SutraBridge service map">
          <div className="orbit-map" data-gravity="">
            <div className="orbit-grid" aria-hidden="true"></div>
            <svg className="orbit-rings" viewBox="0 0 480 340" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <ellipse cx="240" cy="170" rx="176" ry="112" transform="rotate(-18 240 170)"/>
              <ellipse cx="240" cy="170" rx="167" ry="124" transform="rotate(24 240 170)"/>
              <ellipse cx="240" cy="170" rx="115" ry="76"/>
              <circle cx="107" cy="97" r="4"/><circle cx="360" cy="232" r="4"/><circle cx="271" cy="286" r="3"/><circle cx="330" cy="60" r="3"/>
              <path className="orbit-spokes" d="M240 170L141 78M240 170L361 94M240 170L350 258M240 170L119 246"/>
            </svg>
            <div className="orbit-core" aria-hidden="true"><OrbitMark /><strong>SutraBridge</strong></div>
            <a className="orbit-node orbit-node-1" href="#service-web"><span className="orbit-pill"><span className="orbit-dot" aria-hidden="true"></span>Web</span></a>
            <a className="orbit-node orbit-node-2" href="#service-erp"><span className="orbit-pill"><span className="orbit-dot" aria-hidden="true"></span>ERP</span></a>
            <a className="orbit-node orbit-node-3" href="#service-ai"><span className="orbit-pill"><span className="orbit-dot" aria-hidden="true"></span>AI &amp; Automation</span></a>
            <a className="orbit-node orbit-node-4" href="#service-finance"><span className="orbit-pill"><span className="orbit-dot" aria-hidden="true"></span>Finance</span></a>
          </div>
        </nav>
    </section>
  );
}
