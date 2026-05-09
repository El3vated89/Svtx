const fs = require('fs');
const path = require('path');

const dir = 'servtrax-product-site';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const footerLinksReplacement = `          <div class="footer-links">
            <h4 class="mb-2">Industries</h4>
            <a href="industry-landscaping.html" class="text-gray-light hover-white d-block mb-1 text-sm">Lawn Care & Landscaping</a>
            <a href="industry-plumbing.html" class="text-gray-light hover-white d-block mb-1 text-sm">Plumbing</a>
            <a href="industry-cleaning.html" class="text-gray-light hover-white d-block mb-1 text-sm">Cleaning Services</a>
            <a href="industry-hvac.html" class="text-gray-light hover-white d-block mb-1 text-sm">HVAC</a>
            <a href="industry-pest.html" class="text-gray-light hover-white d-block mb-1 text-sm">Pest Control</a>
            <a href="industry-pressure-washing.html" class="text-gray-light hover-white d-block mb-1 text-sm">Pressure Washing</a>
            <a href="industry-handyman.html" class="text-gray-light hover-white d-block mb-1 text-sm">Handyman Services</a>
            <a href="industry-contractors.html" class="text-gray-light hover-white d-block mb-1 text-sm">Contractors</a>
            <a href="industry-equipment-rentals.html" class="text-gray-light hover-white d-block mb-1 text-sm">Equipment Rentals</a>
          </div>`;

const formSelectReplacement = `              <select id="bizType" name="bizType" required class="form-control">
                <option value="">Select industry...</option>
                <option value="lawn">Lawn Care & Landscaping</option>
                <option value="plumbing">Plumbing</option>
                <option value="cleaning">Cleaning Services</option>
                <option value="hvac">HVAC</option>
                <option value="pest">Pest Control</option>
                <option value="pressure_washing">Pressure Washing</option>
                <option value="handyman">Handyman Services</option>
                <option value="contractors">Contractors</option>
                <option value="equipment_rentals">Equipment Rentals</option>
                <option value="other">Other Field Service</option>
              </select>`;

files.forEach(file => {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  const footerRegex = /<div class="footer-links">\s*<h4 class="mb-2">Industries<\/h4>[\s\S]*?<\/div>/i;
  if(footerRegex.test(html)) {
      html = html.replace(footerRegex, footerLinksReplacement);
  }

  const selectRegex = /<select id="bizType" name="bizType" required class="form-control">[\s\S]*?<\/select>/i;
  if(selectRegex.test(html)) {
      html = html.replace(selectRegex, formSelectReplacement);
  }

  fs.writeFileSync(filePath, html, 'utf8');
});
console.log('Updated footer links and access form.');
