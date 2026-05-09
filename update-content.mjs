import fs from 'fs';

const htmlFiles = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

for (const file of htmlFiles) {
  let content = fs.readFileSync(`servtrax-product-site/${file}`, 'utf8');

  // Track -> Organize jobs, customers, routes, and schedules while keeping track of equipment, delays, expenses, and payments in one simple view.
  const trackRegex = /<div class="large-card-header">\s*<span class="step-num">1<\/span>\s*<h3>Track<\/h3>\s*<\/div>\s*<p>[\s\S]*?<\/p>/;
  content = content.replace(trackRegex, `<div class="large-card-header">
              <span class="step-num">1</span>
              <h3>Track</h3>
            </div>
            <p>
              Organize jobs, customers, routes, and schedules while keeping track of equipment, delays, expenses, and payments in one simple view.
            </p>`);

  // Verify -> Capture proof photos, job notes, and timestamps. Keep customers informed through secure, temporary proof links and powerful customer portals.
  const verifyRegex = /<div class="large-card-header">\s*<span class="step-num">2<\/span>\s*<h3>Verify<\/h3>\s*<\/div>\s*<p>[\s\S]*?<\/p>/;
  content = content.replace(verifyRegex, `<div class="large-card-header">
              <span class="step-num">2</span>
              <h3>Verify</h3>
            </div>
            <p>
              Capture proof photos, job notes, and timestamps. Keep customers informed through secure, temporary proof links and powerful customer portals.
            </p>`);

  // Communicate -> Send clean customer updates, service messages, and automatic notifications. Reduce texting chaos and maintain a professional image.
  // We match everything up to `<div class="card large-card">` for the 4th item to be safe, or just clear out the extra demo block.
  // Actually, wait, let's use a non-greedy catch to get exactly the section to remove and replace.
  const communicateRegexMatch = content.match(/<div class="large-card-header">\s*<span class="step-num">3<\/span>\s*<h3>Communicate<\/h3>\s*<\/div>[\s\S]*?<div class="card large-card">\s*<div class="large-card-header">\s*<span class="step-num">4<\/span>/);
  if (communicateRegexMatch) {
      content = content.replace(communicateRegexMatch[0], `<div class="large-card-header">
              <span class="step-num">3</span>
              <h3>Communicate</h3>
            </div>
            <p>
              Send clean customer updates, service messages, and automatic notifications. Reduce texting chaos and maintain a professional image.
            </p>
          </div>
          <div class="card large-card">
            <div class="large-card-header">
              <span class="step-num">4</span>`);
  }

  // Get Paid -> Send secure payment links, log expenses, and track exactly what you're owed. Plus, use AI Dispatcher to automatically send out batch payment reminders.
  const getPaidRegex = /<div class="large-card-header">\s*<span class="step-num">4<\/span>\s*<h3>Get Paid<\/h3>\s*<\/div>\s*<p>[\s\S]*?<\/p>/;
  content = content.replace(getPaidRegex, `<div class="large-card-header">
              <span class="step-num">4</span>
              <h3>Get Paid</h3>
            </div>
            <p>
              Send secure payment links, log expenses, and track exactly what you're owed. Plus, use the AI Dispatcher to automatically send batch payment reminders.
            </p>`);

  // AI Dispatcher Updates
  const aiMockupUserRegex = /"Draft completion messages and proof links for today's lawn jobs."/;
  content = content.replace(aiMockupUserRegex, `"Start my day."`);

  const aiMockupServerRegex = /Done! I've drafted messages for 3 properties\.[\s\S]*?<\/div>(\s*<\/div>)/;
  content = content.replace(aiMockupServerRegex, `Here's your briefing for the day:
              <br><br>
              <div style="background: #f1f5f9; border-left: 3px solid #2563eb; padding: 0.5rem; margin-top: 0.5rem; border-radius: 0 0.5rem 0.5rem 0; font-size: 0.75rem; color: #475569;">
                <strong>Agenda:</strong> 4 jobs scheduled.<br>
                <strong>Pending:</strong> 1 delayed quote to finish.<br>
                <strong>Collections:</strong> 2 missed payments.
              </div>
              <br>
              Should I send batch payment reminders for the missed payments?
            </div>$1`);

  const aiBulletpointRegex = /<li>\s*<strong>Always Confirmed:<\/strong> AI never sends a\s*customer-facing message without your approval\.\s*<\/li>/;
  content = content.replace(aiBulletpointRegex, `<li>
              <strong>Always Confirmed:</strong> AI never sends a
              customer-facing message without your approval.
            </li>
            <li class="mt-2">
              <strong>Daily Briefings:</strong> Say "Start my day" and get an instant rundown of quotes to finish, delayed jobs, and missed payments.
            </li>`);

  // Insert Smart Messaging Section right before the AI Dispatcher or Features section
  const featuresSectionRegex = /<section class="section" id="features">/;
  const smartMessagingHtml = `
    <section class="section border-top border-gray" id="smart-messaging">
      <div class="container grid grid-2 align-center gap-4">
        <div>
          <h2>Smart Messaging. Built-in.</h2>
          <p class="subheadline mt-2 text-primary">Perfect communication without the typing.</p>
          <p class="text-gray mt-2">
            Available on the Starter plan and above, Smart Messaging provides professionally drafted, copy-and-paste text templates for every scenario. 
            Stop typing the same messages over and over. Just copy from ServTrax, paste into your phone's messaging app, and send beautifully formatted updates for ETAs, job completions, and review requests with zero effort.
          </p>
        </div>
        <div class="card bg-white" style="padding: 2rem; border-color: rgba(0,0,0,0.1); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03);">
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1rem;">
             <li style="background: var(--bg-light); padding: 1rem; border-radius: 8px; border-left: 4px solid var(--primary);"><strong>On my way:</strong><br><span style="color: var(--gray); font-size: 0.9rem; margin-top: 0.25rem; display: block; line-height: 1.3;">"Hi there! This is your tech. I'm on my way and should arrive in about 15 minutes."</span></li>
             <li style="background: var(--bg-light); padding: 1rem; border-radius: 8px; border-left: 4px solid var(--success);"><strong>Job completed:</strong><br><span style="color: var(--gray); font-size: 0.9rem; margin-top: 0.25rem; display: block; line-height: 1.3;">"Great news, your service is complete! I've sent the photo proof and invoice to your email."</span></li>
             <li style="background: var(--bg-light); padding: 1rem; border-radius: 8px; border-left: 4px solid var(--accent);"><strong>Review request:</strong><br><span style="color: var(--gray); font-size: 0.9rem; margin-top: 0.25rem; display: block; line-height: 1.3;">"Thank you for your business! If you were happy with our service, please consider leaving a review."</span></li>
          </ul>
        </div>
      </div>
    </section>
    `;
    
  if (content.match(featuresSectionRegex) && !content.includes('id="smart-messaging"')) {
      content = content.replace(featuresSectionRegex, smartMessagingHtml + '\n<section class="section" id="features">');
  }

  // Save changes
  fs.writeFileSync(`servtrax-product-site/${file}`, content);
}

console.log("Updated workflow wording, removed old mockup in the communicate card, added Smart Messaging section, and updated AI Dispatcher with Start my day.");
