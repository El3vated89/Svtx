const fs = require('fs');

let content = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

// 1. Social Proof Banner (Loved By)
// Insert right after the hero section closing tag
const heroEndMatch = '</section>';
const heroRegex = /<section class="hero bg-light">[\s\S]*?<\/section>/;
const heroSection = content.match(heroRegex);

const socialProofBanner = `
    <!-- Social Proof Banner -->
    <section class="section pt-4 pb-4" style="background: white; border-bottom: 1px solid #e2e8f0; border-top: 1px solid #e2e8f0;">
      <div class="container">
        <p class="text-center text-sm text-gray" style="text-transform: uppercase; letter-spacing: 1px; font-weight: 700; margin-bottom: 2rem;">Loved by Service Professionals</p>
        <div class="grid grid-3 gap-2">
          <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="color: #f59e0b; margin-bottom: 0.5rem; font-size: 1.25rem;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p style="font-size: 0.95rem; font-style: italic; color: var(--navy); margin-bottom: 1rem;">"ServTrax cut our dispatch time in half. The guys in the field love how easy it is to upload proof photos."</p>
            <div style="font-weight: 700; font-size: 0.85rem; color: #0f172a;">Mark T.</div>
            <div style="font-size: 0.75rem; color: var(--gray);">Apex Plumbing</div>
          </div>
          <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="color: #f59e0b; margin-bottom: 0.5rem; font-size: 1.25rem;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p style="font-size: 0.95rem; font-style: italic; color: var(--navy); margin-bottom: 1rem;">"Finally, a tool that lets us track all our jobs and automatically text the customer when we finish."</p>
            <div style="font-weight: 700; font-size: 0.85rem; color: #0f172a;">Sarah L.</div>
            <div style="font-size: 0.75rem; color: var(--gray);">ProClean</div>
          </div>
          <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="color: #f59e0b; margin-bottom: 0.5rem; font-size: 1.25rem;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p style="font-size: 0.95rem; font-style: italic; color: var(--navy); margin-bottom: 1rem;">"No more disputing if a lawn was mowed. The proof links have increased our cash flow 20%."</p>
            <div style="font-weight: 700; font-size: 0.85rem; color: #0f172a;">Jason K.</div>
            <div style="font-size: 0.75rem; color: var(--gray);">GreenLawn Care</div>
          </div>
        </div>
      </div>
    </section>
`;

if (heroSection && heroSection[0]) {
  content = content.replace(heroSection[0], heroSection[0] + socialProofBanner);
}


// 2. Pricing Toggle
const pricingToggleCode = `
        <!-- Pricing Toggle -->
        <div style="width: 100%; display: flex; justify-content: center; margin-bottom: 3rem;">
          <div style="display: inline-flex; align-items: center; background: white; padding: 0.5rem; border-radius: 999px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); position: relative;">
            <button id="price-toggle-monthly" style="background: var(--navy); color: white; padding: 0.5rem 1.25rem; border-radius: 999px; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s;">Monthly</button>
            <button id="price-toggle-annual" style="background: transparent; color: var(--navy); padding: 0.5rem 1.25rem; border-radius: 999px; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 0.4rem;">
              Annually
              <span style="background: #10b981; color: white; font-size: 0.65rem; padding: 0.15rem 0.5rem; border-radius: 999px; font-weight: 800; text-transform: uppercase;">Save 20%</span>
            </button>
          </div>
        </div>
`;

// Insert it right before <div class="grid pricing-grid">
content = content.replace(/<div class="grid pricing-grid">/, pricingToggleCode + '<div class="grid pricing-grid">');

// Update prices to toggle spans
content = content.replace('<div class="plan-price">$9.99 <span>/month</span></div>', '<div class="plan-price"><span class="price-val" data-monthly="9.99" data-annual="7.99">9.99</span> <span>/month</span></div>');
content = content.replace('<div class="plan-price pro">$19.99 <span>/month</span></div>', '<div class="plan-price pro"><span class="price-val" data-monthly="19.99" data-annual="15.99">19.99</span> <span>/month</span></div>');
content = content.replace('<div class="plan-price pro-plus">\n                  $29.99 <span>/month</span>\n                </div>', '<div class="plan-price pro-plus"><span class="price-val" data-monthly="29.99" data-annual="23.99">29.99</span> <span>/month</span></div>');

// Add inline script for the toggle to index.html at the end of body or just before </body>
const scriptCode = `
<script>
  document.addEventListener('DOMContentLoaded', function() {
    const btnMonthly = document.getElementById('price-toggle-monthly');
    const btnAnnual = document.getElementById('price-toggle-annual');
    const prices = document.querySelectorAll('.price-val');
    
    if(btnMonthly && btnAnnual) {
      btnMonthly.addEventListener('click', () => {
        btnMonthly.style.background = 'var(--navy)';
        btnMonthly.style.color = 'white';
        btnAnnual.style.background = 'transparent';
        btnAnnual.style.color = 'var(--navy)';
        
        prices.forEach(el => {
          el.innerText = el.getAttribute('data-monthly');
        });
      });
      
      btnAnnual.addEventListener('click', () => {
        btnAnnual.style.background = 'var(--navy)';
        btnAnnual.style.color = 'white';
        btnMonthly.style.background = 'transparent';
        btnMonthly.style.color = 'var(--navy)';
        
        prices.forEach(el => {
          el.innerText = el.getAttribute('data-annual');
        });
      });
    }
  });
</script>
</body>
`;

content = content.replace('</body>', scriptCode);

fs.writeFileSync('servtrax-product-site/index.html', content, 'utf8');
