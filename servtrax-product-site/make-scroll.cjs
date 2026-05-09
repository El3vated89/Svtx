const fs = require('fs');
const path = require('path');

const dir = 'servtrax-product-site';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // 1. REVIEWS
  // Replace the first `<div class="grid grid-3 gap-2">` after "Loved by Service Professionals"
  html = html.replace(
    /(Loved by Service Professionals\s*<\/p>\s*)<div class="grid grid-3 gap-2">/i,
    '$1<div class="side-scroll-container">'
  );

  // 2. SCHEDULE SMARTER
  // Replace the `<div class="grid grid-2 gap-4">` directly after the schedule smarter header
  // Note: formatting might vary (newlines). Let's use a regex that matches the header and the grid.
  const scheduleSmarterRegex = /(<h2>Schedule smarter without extra admin<\/h2>[\s\S]*?<\/div>)\s*<div class="grid grid-2 gap-4">/i;
  html = html.replace(scheduleSmarterRegex, '$1\n        <div class="side-scroll-container">');
  
  // 3. COMPARE FEATURES
  const compareRegex = /<div\s*class="features-breakdown"\s*style="\s*display:\s*grid;\s*gap:\s*1\.5rem;\s*grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(280px,\s*1fr\)\);\s*text-align:\s*left;\s*"\s*>/is;
  html = html.replace(compareRegex, '<div class="features-breakdown side-scroll-container side-scroll-large" style="text-align: left; padding-bottom: 2rem;">');

  // 4. WAIT! The compare feature HTML had `auto-fit, minmax(280px, 1fr)`... but maybe prettier rearranged it?
  // Let's create a more robust regex for Compare Features
  const compareTextRegex = /(<h2>Compare Features<\/h2>[\s\S]*?<\/div>\s*)<div[^>]*class="features-breakdown"[^>]*>/is;
  html = html.replace(compareTextRegex, '$1<div class="features-breakdown side-scroll-container side-scroll-large" style="text-align: left; padding-bottom: 2rem;">');

  fs.writeFileSync(filePath, html, 'utf8');
  console.log('Processed scrolling for ' + file);
});
