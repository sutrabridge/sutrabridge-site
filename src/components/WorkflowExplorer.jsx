export function WorkflowExplorer() {
  return (
<section className="section wrap workflow-lab" id="workflow-lab" aria-labelledby="workflow-lab-title">
      <div className="lab-intro">
        <div className="eyebrow">WORKFLOW EXPLORER</div>
        <h2 id="workflow-lab-title">Start with the problem.</h2>
        <p>Pick an example to see what we’d check, what we’d change in the tools you already have, and how it would help your team.</p>
        <a className="text-link" href="#contact">Discuss your workflow</a>
      </div>
      <div className="lab-cases">
        <details name="workflow-lab-case" open>
          <summary><span className="lab-domain">WEB &amp; E-COMMERCE</span><strong>Customers drop out before checkout</strong></summary>
          <dl><div><dt>Find the cause</dt><dd>Walk through the mobile buying journey. Find whether shoppers get stuck at product selection, delivery information or checkout.</dd></div><div><dt>Improve what you use</dt><dd>Simplify the pages and checkout in your existing website or store platform.</dd></div><div><dt>What gets easier</dt><dd>Customers see what to do next. Your team keeps managing the same store.</dd></div></dl>
        </details>
        <details name="workflow-lab-case">
          <summary><span className="lab-domain">FINANCE &amp; REPORTING</span><strong>Reports take too long to prepare</strong></summary>
          <dl><div><dt>Find the cause</dt><dd>Trace where the team rekeys data, compares exports by hand or rebuilds the same dashboard each week.</dd></div><div><dt>Improve what you use</dt><dd>Use your existing ERP exports and Excel or Power BI to refresh reports, reconcile balances and flag exceptions.</dd></div><div><dt>What gets easier</dt><dd>Refresh the report instead of rebuilding it. Review only the items that need a decision.</dd></div></dl>
        </details>
        <details name="workflow-lab-case">
          <summary><span className="lab-domain">ERP &amp; INTEGRATIONS</span><strong>Sales and warehouse teams see different stock</strong></summary>
          <dl><div><dt>Find the cause</dt><dd>Follow a product from receipt to dispatch and check when each team updates the stock record.</dd></div><div><dt>Improve what you use</dt><dd>Correct item and location mappings and improve the handoff between your existing ERP and store or warehouse workflow.</dd></div><div><dt>What gets easier</dt><dd>Teams can work from the same stock record and spot discrepancies without maintaining another spreadsheet.</dd></div></dl>
        </details>
        <details name="workflow-lab-case">
          <summary><span className="lab-domain">AI &amp; AUTOMATION</span><strong>Requests get lost in the shared inbox</strong></summary>
          <dl><div><dt>Find the cause</dt><dd>Check which messages are repetitive and where handoffs or follow-ups are missed.</dd></div><div><dt>Improve what you use</dt><dd>Use rules and, where appropriate, AI to sort requests, draft replies or flag exceptions in the inbox your team already uses.</dd></div><div><dt>What gets easier</dt><dd>Staff review uncertain replies and handle unusual requests without checking a second queue.</dd></div></dl>
        </details>
      </div>
    </section>
  );
}
