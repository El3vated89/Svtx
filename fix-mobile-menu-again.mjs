import fs from 'fs';

let script = fs.readFileSync('servtrax-product-site/script.js', 'utf8');

// The file ends with }); followed by the custom indBtn logic
const parts = script.split('});');
// Assuming the last occurrence of '});' was the end of DOMContentLoaded
if (parts.length > 2) {
    // Reconstruct without the last '});'
    const lastPart = parts.pop();
    script = parts.join('});') + lastPart + '\n});';
}
fs.writeFileSync('servtrax-product-site/script.js', script);
console.log("Moved script logic inside DOMContentLoaded");

// Fix index.html and all industry pages
const htmlFiles = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

for (const file of htmlFiles) {
  let content = fs.readFileSync(`servtrax-product-site/${file}`, 'utf8');
  
  // Replace the button class 'mobile-link' with 'mobile-nav-title'
  content = content.replace('id="mobile-industries-btn" class="mobile-link"', 'id="mobile-industries-btn" class="mobile-nav-title"');
  // It needs the padding and border-bottom styling that .mobile-link gave it
  content = content.replace('class="mobile-nav-title" style="width: 100%; display: flex;', 'class="mobile-nav-title" style="width: 100%; display: flex; padding: 0.5rem 0; border-bottom: 1px solid var(--bg-light); font-size: 1.125rem;');
  
  fs.writeFileSync(`servtrax-product-site/${file}`, content);
}
console.log("Fixed mobile menu click issues!");
