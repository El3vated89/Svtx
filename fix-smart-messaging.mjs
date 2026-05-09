import fs from 'fs';

const htmlFiles = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

const oldRegex = /<section class="section border-top border-gray" id="smart-messaging">([\s\S]*?)<\/section>/;

const newSection = `<section class="section border-top border-gray" id="smart-messaging">
      <div class="container grid grid-2 align-center gap-4">
        <div style="padding-right: 1rem;">
          <h2>Smart Messaging. Built-in.</h2>
          <p class="subheadline mt-2 text-primary" style="font-size: 1.1rem; line-height: 1.4;">Perfect communication without the typing.</p>
          <p class="text-gray mt-2" style="font-size: 0.95rem; line-height: 1.5;">
            Smart Messaging provides professionally drafted text templates for every scenario. 
            Stop typing the same messages over and over. Copy from ServTrax, paste into your phone's messaging app, and send updates for ETAs, job completions, and reviews with zero effort.
          </p>
        </div>
        <div class="card bg-white" style="padding: 1.5rem; border-color: rgba(0,0,0,0.1); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03);">
          <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
             <li style="background: var(--bg-light); padding: 0.75rem 1rem; border-radius: 8px; border-left: 4px solid var(--primary);"><strong>On my way:</strong><br><span style="color: var(--gray); font-size: 0.85rem; margin-top: 0.2rem; display: block; line-height: 1.3;">"Hi there! This is your tech. I'm on my way and should arrive in about 15 minutes."</span></li>
             <li style="background: var(--bg-light); padding: 0.75rem 1rem; border-radius: 8px; border-left: 4px solid var(--success);"><strong>Job completed:</strong><br><span style="color: var(--gray); font-size: 0.85rem; margin-top: 0.2rem; display: block; line-height: 1.3;">"Great news, your service is complete! I've sent the photo proof and invoice to your email."</span></li>
             <li style="background: var(--bg-light); padding: 0.75rem 1rem; border-radius: 8px; border-left: 4px solid var(--accent);"><strong>Review request:</strong><br><span style="color: var(--gray); font-size: 0.85rem; margin-top: 0.2rem; display: block; line-height: 1.3;">"Thank you for your business! If you were happy with our service, please consider leaving a review."</span></li>
          </ul>
        </div>
      </div>
    </section>`;

for (const file of htmlFiles) {
  let content = fs.readFileSync(`servtrax-product-site/${file}`, 'utf8');
  content = content.replace(oldRegex, newSection);
  fs.writeFileSync(`servtrax-product-site/${file}`, content);
}
console.log("Updated smart messaging section");
