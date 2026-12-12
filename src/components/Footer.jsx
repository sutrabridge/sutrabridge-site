export function Footer({ year }) {
  return (
<footer id="disclaimer">
    <div className="wrap footer-main"><a className="brand brand-footer" href="#home"><span className="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>SutraBridge <b>Technologies</b></span></a><span className="footer-line">Connecting business needs to digital solutions.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
    <div className="wrap footer-disclaimer" id="website-disclaimer"><h2>A note about our work</h2><p>The examples on this site are concept demonstrations, created to share how we think and design. They are not client projects. For every project, we’ll agree the scope, timing and deliverables with you before work begins.</p></div>
    <div className="wrap footer-bottom"><span>© <span id="year">{year}</span> SutraBridge Technologies. All rights reserved.</span><span>India · Working worldwide</span></div>
  </footer>
  );
}
