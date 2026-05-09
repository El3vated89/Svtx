const fs = require('fs');
let html = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

const tableStartIdx = html.indexOf('<div class="table-responsive">');
const tableEndIdx = html.indexOf('</table>\n        </div>', tableStartIdx) + 23;

const checkIcon = `
<svg style="flex-shrink:0" viewBox="0 0 24 24" fill="none" width="18" height="18" class="text-primary" stroke="#059669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="20 6 9 17 4 12"></polyline>
</svg>`;

const newFeaturesBreakdown = `
<div class="features-breakdown" style="display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); text-align: left;">
  
  <div class="card feature-card" style="border-top: 4px solid var(--gray); padding: 1.5rem;">
    <h3 style="margin-top: 0; font-size: 1.25rem;">Core Platform</h3>
    <p class="text-gray" style="font-size: 0.9rem; margin-bottom: 1rem;">Included free for all users.</p>
    <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Calendar jobs</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Unlimited Customers & Services</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Photo proof & Links</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Payment request links</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">
        <svg style="flex-shrink:0" viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        AI Dispatcher (7-Day Trial)
      </li>
    </ul>
  </div>

  <div class="card feature-card" style="border-top: 4px solid #10b981; padding: 1.5rem;">
    <h3 style="margin-top: 0; font-size: 1.25rem; color: #10b981;">Workflow Suite</h3>
    <p class="text-gray" style="font-size: 0.9rem; margin-bottom: 1rem;">Included on <strong>Starter</strong> and above.</p>
    <ul style="list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; font-size: 0.95rem;">
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Route jobs</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Appointments</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Work orders</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Checklist jobs</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Projects</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Rental jobs</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem; grid-column: span 2;">${checkIcon} Time & Expense tracking</li>
    </ul>
  </div>

  <div class="card feature-card" style="border-top: 4px solid #6366f1; padding: 1.5rem;">
    <h3 style="margin-top: 0; font-size: 1.25rem; color: #6366f1;">Client & AI Enhancements</h3>
    <p class="text-gray" style="font-size: 0.9rem; margin-bottom: 1rem;">Included on <strong>Pro</strong> and above.</p>
    <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} <strong>Full AI Dispatcher</strong></li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} Customer portal</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} ServGate (Onboarding)</li>
      <li style="display: flex; align-items: flex-start; gap: 0.5rem;">${checkIcon} 500+ SMS Credits</li>
    </ul>
  </div>

</div>
`;

if (tableStartIdx > -1 && tableEndIdx > -1) {
  html = html.substring(0, tableStartIdx) + newFeaturesBreakdown + html.substring(tableEndIdx);
  fs.writeFileSync('servtrax-product-site/index.html', html);
  console.log("HTML modified successfully.");
} else {
  console.log("Could not find table boundaries.");
}
