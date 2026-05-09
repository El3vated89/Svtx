const fs = require('fs');
const path = require('path');

const dir = 'servtrax-product-site';
const files = fs.readdirSync(dir).filter(f => f.startsWith('industry-') && f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');
  let newHtml = html.replace(/(>Jump to Full Feature Comparison &darr;<\/a\s*>\s*<\/p>)\s*<\/div>/g, '$1');
  if (newHtml !== html) {
    fs.writeFileSync(filePath, newHtml);
    console.log(`Fixed ${file}`);
  }
});
