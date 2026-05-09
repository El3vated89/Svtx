import fs from 'fs';

let script = fs.readFileSync('servtrax-product-site/script.js', 'utf8');

// Fix: Prevent mobile-industries-btn from closing the menu
const oldClick = `mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  });`;

const newClick = `mobileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Don't close if they expand the industries dropdown
      if (e.target.closest('#mobile-industries-btn')) return;
      
      if (mobileMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  });`;

script = script.replace(oldClick, newClick);
fs.writeFileSync('servtrax-product-site/script.js', script);

// Fix headers in all HTML files
const htmlFiles = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

for (const file of htmlFiles) {
  let content = fs.readFileSync(`servtrax-product-site/${file}`, 'utf8');
  
  // Make Login visible on mobile
  // It looks like: <a href="#login" class="nav-link d-none-mobile" style="margin-right: 1.5rem; font-weight: 600; color: var(--navy)">Log In</a>
  const loginRegex = /<a href="#login" class="nav-link d-none-mobile"(.*?margin-right:\s*)1\.5rem(.*?)(Log In|Login)<\/a>/g;
  
  content = content.replace(loginRegex, (match, p1, p2, p3) => {
    // Remove d-none-mobile, change margin to 1rem for mobile 
    return `<a href="#login" class="nav-link" ${p1}1rem${p2}${p3}</a>`;
  });

  // Ensure nav-actions is display: flex and align-items: center
  content = content.replace('class="nav-actions"', 'class="nav-actions" style="display: flex; align-items: center;"');

  fs.writeFileSync(`servtrax-product-site/${file}`, content);
}
console.log("Fixed script and html");
