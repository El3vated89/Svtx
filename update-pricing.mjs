import fs from 'fs';
import path from 'path';

const files = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

for (const file of files) {
  let content = fs.readFileSync(path.join('servtrax-product-site', file), 'utf8');

  // Hero Subtitle
  content = content.replace(
    'ServTrax is the daily command center for service businesses.<br />AI\n            dispatcher. Real proof. Faster payments.',
    'Most apps help you quote the job. ServTrax helps you finish it, prove it, communicate it, and get paid.'
  );
  content = content.replace(
      'ServTrax is the daily command center for service businesses.<br />AI dispatcher. Real proof. Faster payments.',
      'Most apps help you quote the job. ServTrax helps you finish it, prove it, communicate it, and get paid.'
  );

  // Free Plan
  content = content.replace(
    '<div class="plan-subtitle mt-1">Always free. Forever.</div>',
    '<div class="plan-subtitle mt-1" style="font-size: 0.9rem; line-height: 1.3; color: var(--navy); font-weight: 500;">Track real jobs. Capture proof. Send proof links. Start free.<br><span style="font-weight: normal; color: var(--gray); display: block; margin-top: 4px;">Start proving work and getting paid without changing how you run your business.</span></div>'
  );
  content = content.replace('AI DISPATCHER 7-DAY TRIAL', 'AI TRIAL ONLY');

  // Starter Plan Headline
  content = content.replace(
    /<div class="plan-price">\$9\.99 <span>\/month<\/span><\/div>\s*<\/div>/,
    `<div class="plan-price">$9.99 <span>/month</span></div>
              </div>
              <div class="plan-subtitle mt-3 mb-2" style="font-size: 0.9rem; line-height: 1.3; color: var(--navy); font-weight: 500;">Routes, job flows, proof, payments, and simple AI help for daily field work.</div>`
  );

  // Growth Plan (formerly Pro)
  content = content.replace(/<div class="plan-header pro">PRO<\/div>/g, '<div class="plan-header pro">GROWTH</div>');
  content = content.replace(
    /<div class="plan-price pro">\$19\.99 <span>\/month<\/span><\/div>\s*<\/div>/,
    `<div class="plan-price pro">$19.99 <span>/month</span></div>
              </div>
              <div class="plan-subtitle mt-3 mb-2" style="font-size: 0.9rem; line-height: 1.3; color: var(--navy); font-weight: 500;">Smarter AI, customer portal, email tools, and bigger workflow support.</div>`
  );
  content = content.replace(/>Start Pro<\/a>/g, '>Start Growth</a>');
  content = content.replace('Everything in Starter, plus:', 'Everything in Starter, plus:'); // already has it? Wait, let's verify later.

  // Business Plan (formerly Pro Plus)
  content = content.replace(/<div class="plan-header pro-plus">PRO PLUS \(TEAMS\)<\/div>/g, '<div class="plan-header pro-plus">BUSINESS</div>');
  content = content.replace(
    /<div class="plan-price pro-plus">\s*\$29\.99 <span>\/month<\/span>\s*<\/div>\s*<\/div>/,
    `<div class="plan-price pro-plus">
                  $29.99 <span>/month</span>
                </div>
              </div>
              <div class="plan-subtitle mt-3 mb-2" style="font-size: 0.9rem; line-height: 1.3; color: var(--navy); font-weight: 500;">Team-ready operations with SMS, advanced AI, equipment, supplies, branding, and exports.</div>`
  );
  content = content.replace(/>Start Pro Plus<\/a>/g, '>Start Business</a>');
  content = content.replace('Everything in Pro, plus:', 'Everything in Growth, plus:');

  // Overarching Pricing Description
  content = content.replace(
    /Everything you need to run and grow your service business\.\s*<br \/>/,
    `Starter includes AI Dispatcher for simple daily actions like moving jobs, adjusting routes, and drafting one-customer messages. Growth and Business unlock larger requests, smarter summaries, bulk-safe workflows, and deeper communication automation.<br />`
  );

  // Update Feature text for AI limits
  content = content.replace(
    /<li><strong>Full AI Assistant access<\/strong><\/li>/g,
    '<li><strong>Everyday system changes</strong> (AI)</li>'
  );

  content = content.replace(
    /<li class="pro-feature">\s*<strong>Full AI Assistant access<\/strong>\s*<\/li>/g,
    '<li class="pro-feature">\n                  <strong>Larger workflow support</strong> (AI)\n                </li>'
  );

  content = content.replace(
    /<li class="pro-plus-feature">\s*<strong>Full AI Assistant access<\/strong>\s*<\/li>/g,
    '<li class="pro-plus-feature">\n                  <strong>Advanced operational AI</strong>\n                </li>'
  );
  
  // Make sure to add Advanced AI to Business
  if (content.includes('<li class="pro-plus-feature">')) {
  	// It doesn't seem Pro Plus had a feature named full AI access explicitly mentioned in the list, let's check
  }

  fs.writeFileSync(path.join('servtrax-product-site', file), content);
}
console.log('Pricing text updated');
