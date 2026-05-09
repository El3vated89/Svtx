const fs = require('fs');
const path = require('path');

const dir = 'servtrax-product-site';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Business Number block (Smart Messaging area)
  // Starts with `<div style="margin-bottom: 1.5rem">`... ends with `</div>` right before `<div> <strong>AI Voice`
  html = html.replace(/<div style="margin-bottom: 1\.5rem">\s*<strong[^>]*>\s*ServTrax Business Number<\/strong>[\s\S]*?<\/div>/g, '');
  html = html.replace(/<div>\s*<strong[^>]*>\s*AI Voice Intake<\/strong>[\s\S]*?<\/div>/g, '');
  
  html = html.replace(/<li[^>]*>\s*<svg[^>]*>[\s\S]*?<\/svg>\s*SMS Workflows \(credits apply\)\s*<\/li>/ig, '');
  html = html.replace(/<li[^>]*>\s*<svg[^>]*>[\s\S]*?<\/svg>\s*<strong>\$10\/mo<\/strong>&nbsp; ServTrax Business Number\s*<\/li>/ig, '');
  html = html.replace(/<li[^>]*>\s*<strong>\$10\/mo<\/strong>&nbsp; ServTrax Business Number\s*<\/li>/ig, '');
  html = html.replace(/<li class="pro-plus-feature">\s*SMS workflows[\s\S]*?<\/li>/ig, '');
  
  fs.writeFileSync(filePath, html, 'utf8');
  console.log('Processed ' + file);
});
