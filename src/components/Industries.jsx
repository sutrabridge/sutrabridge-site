import { IndustrySelector } from './IndustrySelector.jsx';

const industries = [
  { id: 'sector-real-estate', label: 'Real estate', content: (<>
<div className="industry-summary">
                <div className="industry-label">Real estate</div>
                <h3>See early where a project is slipping.</h3>
                <p>Project finance, management reporting and automation for real-estate teams. Bring collections, costs and exceptions together without rebuilding the report every week.</p>
                <a className="industry-cta" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
              </div>
              <ul className="industry-capabilities" role="list">
                <li><strong>Project MIS</strong><span>Budget vs. actual, project spend and cash-flow visibility</span></li>
                <li><strong>Collections & payables</strong><span>Customer dues, vendor ageing and bank reconciliation</span></li>
                <li><strong>Red-flag reporting</strong><span>Highlight overdue balances, cost overruns and unusual entries</span></li>
                <li><strong>Payroll tracking</strong><span>Track payroll costs by project and flag differences for review</span></li>
              </ul>
</>) },
  { id: 'sector-healthcare', label: 'Healthcare admin', content: (<>
<div className="industry-summary">
                <div className="industry-label">Healthcare admin</div>
                <h3>Make administrative work easier to track.</h3>
                <p>Organise non-clinical workflows so teams can follow up without keeping a separate spreadsheet for every process.</p>
                <a className="industry-cta" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
              </div>
              <ul className="industry-capabilities" role="list">
                <li><strong>Enquiry tracking</strong><span>Appointment and front-desk follow-up</span></li>
                <li><strong>Finance reporting</strong><span>Outstanding invoices and expense tracking</span></li>
                <li><strong>Workflow automation</strong><span>Route routine requests and exceptions for review</span></li>
              </ul>
</>) },
  { id: 'sector-hospitality', label: 'Hospitality', content: (<>
<div className="industry-summary">
                <div className="industry-label">Hospitality</div>
                <h3>See sales and operating costs together.</h3>
                <p>Connect daily sales, expenses and operating reports across locations.</p>
                <a className="industry-cta" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
              </div>
              <ul className="industry-capabilities" role="list">
                <li><strong>Daily sales MIS</strong><span>Track sales and payment modes consistently</span></li>
                <li><strong>Vendor reconciliation</strong><span>Compare vendor statements and invoices</span></li>
                <li><strong>Owner reporting</strong><span>Compare revenue, costs and open items across locations</span></li>
              </ul>
</>) },
  { id: 'sector-education', label: 'Education', content: (<>
<div className="industry-summary">
                <div className="industry-label">Education</div>
                <h3>See which enquiries, fees and follow-ups need attention.</h3>
                <p>Simplify admissions and financial tracking without asking staff to maintain duplicate records.</p>
                <a className="industry-cta" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
              </div>
              <ul className="industry-capabilities" role="list">
                <li><strong>Admissions tracking</strong><span>Keep enquiries and follow-ups in one place</span></li>
                <li><strong>Fee reporting</strong><span>Track collected and outstanding amounts</span></li>
                <li><strong>Staff cost tracking</strong><span>Build consistent payroll and operating-cost reports</span></li>
              </ul>
</>) },
  { id: 'sector-growing-businesses', label: 'Growing businesses', content: (<>
<div className="industry-summary">
                <div className="industry-label">Growing businesses</div>
                <h3>Make your existing systems work together.</h3>
                <p>Connect your website, ERP and reporting tools, then automate one repetitive workflow at a time.</p>
                <a className="industry-cta" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
              </div>
              <ul className="industry-capabilities" role="list">
                <li><strong>Web & ERP</strong><span>Move approved order details into your existing workflow</span></li>
                <li><strong>Finance dashboards</strong><span>See receivables, payables and cash in one view</span></li>
                <li><strong>AI-assisted review</strong><span>Extract data from documents and route exceptions to people</span></li>
              </ul>
</>) },
];

export function Industries() {
  return (
<section className="industry-section" id="industries" data-gravity="">
      <div className="wrap industry-shell">
        <div className="industry-heading">
          <div><div className="eyebrow eyebrow-light">BUILT AROUND YOUR WORLD</div><h2>Different industries.<br /><em>Different workflows.</em></h2></div>
          <p>Start with the work you need to improve. We’ll design around the systems and reporting your team already uses.</p>
        </div>
        <IndustrySelector industries={industries} />
      </div>
    </section>
  );
}
