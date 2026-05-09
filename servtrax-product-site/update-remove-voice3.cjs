const fs = require('fs');
const path = require('path');

const dir = 'servtrax-product-site';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Let's just nuke blocks line by line or using generous regex
  // AI Voice component:
  let idx = html.indexOf('ServTrax Business Number</strong');
  while (idx !== -1) {
    let startDiv = html.lastIndexOf('<div', idx);
    let endDiv = html.indexOf('</div>', idx) + 6;
    if (startDiv !== -1 && endDiv !== -1) {
       html = html.substring(0, startDiv) + html.substring(endDiv);
    }
    idx = html.indexOf('ServTrax Business Number</strong');
  }

  idx = html.indexOf('AI Voice Intake</strong');
  while (idx !== -1) {
    let startDiv = html.lastIndexOf('<div', idx);
    let endDiv = html.indexOf('</div>', idx) + 6;
    if (startDiv !== -1 && endDiv !== -1) {
       html = html.substring(0, startDiv) + html.substring(endDiv);
    }
    idx = html.indexOf('AI Voice Intake</strong');
  }

  idx = html.indexOf('SMS Workflows (credits apply)');
  while (idx !== -1) {
    let startLi = html.lastIndexOf('<li', idx);
    let endLi = html.indexOf('</li>', idx) + 5;
    if (startLi !== -1 && endLi !== -1) {
       html = html.substring(0, startLi) + html.substring(endLi);
    }
    idx = html.indexOf('SMS Workflows (credits apply)');
  }

  idx = html.indexOf('ServTrax Business Number');
  while (idx !== -1) {
    let startLi = html.lastIndexOf('<li', idx);
    let endLi = html.indexOf('</li>', idx) + 5;
    
    // check if it's actually inside a list item
    if (startLi !== -1 && endLi !== -1 && (idx - startLi) < 500) {
       html = html.substring(0, startLi) + html.substring(endLi);
    } else {
        // Just break out if we found something weird to avoid infinite loops
        break;
    }
    idx = html.indexOf('ServTrax Business Number');
  }

  idx = html.indexOf('SMS workflows');
  while (idx !== -1) {
    let startLi = html.lastIndexOf('<li', idx);
    let endLi = html.indexOf('</li>', idx) + 5;
    if (startLi !== -1 && endLi !== -1 && (idx - startLi) < 500) {
       html = html.substring(0, startLi) + html.substring(endLi);
    } else {
        break;
    }
    idx = html.indexOf('SMS workflows');
  }

  fs.writeFileSync(filePath, html, 'utf8');
  console.log('Processed ' + file);
});
