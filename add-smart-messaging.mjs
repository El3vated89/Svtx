import fs from 'fs';

const htmlFiles = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

const communicateWorkflowRegex = /<div class="card large-card">\s*<div class="large-card-header">\s*<span class="step-num">3<\/span>\s*<h3>Communicate<\/h3>\s*<\/div>\s*<p>\s*Send clean customer updates, shareable proof links, and service\s*messages\. Reduce texting chaos\.\s*<\/p>\s*<\/div>/g;

const communicateWorkflowReplacement = `<div class="card large-card">
            <div class="large-card-header">
              <span class="step-num">3</span>
              <h3>Communicate</h3>
            </div>
            <p>
              Send clean customer updates, shareable proof links, and use Smart Messaging copy and paste templates to reduce texting chaos.
            </p>
            <div class="smart-messaging-demo mt-3" style="background: var(--bg-light); border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem; position: relative; margin-top: 1rem;">
              <p style="font-size: 0.8rem; font-weight: 600; color: var(--navy); margin-bottom: 0.5rem; display: flex; align-items: center; justify-content: space-between;">
                <span>Smart Messaging Templates</span>
              </p>
              <div style="background: white; padding: 0.75rem; border-radius: 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); margin-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; cursor: pointer;">
                <p style="font-size: 0.8rem; color: var(--gray); margin-bottom: 0; line-height: 1.3;">"Hi! I'm on my way and should arrive in 15 mins."</p>
                <div style="background: #eff6ff; padding: 0.25rem; border-radius: 4px; color: var(--primary);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                </div>
              </div>
              <div style="background: white; padding: 0.75rem; border-radius: 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; cursor: pointer;">
                <p style="font-size: 0.8rem; color: var(--gray); margin-bottom: 0; line-height: 1.3;">"Job completed! Check your email for the invoice."</p>
                <div style="background: #eff6ff; padding: 0.25rem; border-radius: 4px; color: var(--primary);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                </div>
              </div>
            </div>
          </div>`;


for (const file of htmlFiles) {
  let content = fs.readFileSync(`servtrax-product-site/${file}`, 'utf8');

  // Replace Workflow 3 'Communicate' card
  content = content.replace(communicateWorkflowRegex, communicateWorkflowReplacement);

  // Add Smart Messaging to the main Checkmarks features #features
  // We'll insert it right after the first item "Work orders & Projects"
  const workOrdersRegex = /<div class="feature-item">\s*<svg\s*class="check-icon"\s*xmlns="http:\/\/www\.w3\.org\/2000\/svg"\s*width="20"\s*height="20"\s*fill="none"\s*stroke="currentColor"\s*stroke-width="2"\s*stroke-linecap="round"\s*stroke-linejoin="round"\s*>\s*<polyline points="20 6 9 17 4 12"><\/polyline>\s*<\/svg>\s*Work orders \& Projects\s*<\/div>/;
  
  if (content.match(workOrdersRegex) && !content.includes("Smart Messaging Text Templates")) {
    const replacement = `<div class="feature-item">
            <svg class="check-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Work orders & Projects
          </div>
          <div class="feature-item">
            <svg class="check-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Smart Messaging Templates
          </div>`;
    content = content.replace(workOrdersRegex, replacement);
  }

  // Add to Starter Tier
  // <li>Payment & expense tracking</li> -> <li>Smart messaging templates</li>\n<li>Payment & expense tracking</li>
  content = content.replace(/<li>Payment \& expense tracking<\/li>/g, `<li>Smart messaging templates</li>\n                <li>Payment & expense tracking</li>`);

  fs.writeFileSync(`servtrax-product-site/${file}`, content);
}
console.log("Smart Messaging instructions completed.");
