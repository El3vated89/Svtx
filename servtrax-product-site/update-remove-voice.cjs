const fs = require('fs');
const path = require('path');

const dir = 'servtrax-product-site';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  // Remove Business Number block 
  // lines 2834-2851 approx
  const block1Regex = /<div style="margin-bottom: 1\.5rem">\s*<strong\s*style="color: var\(--navy\); display: block; margin-bottom: 0\.25rem"\s*>ServTrax Business Number<\/strong>\s*<p\s*style="[\s\S]*?"\s*>\s*Add a dedicated business number[\s\S]*?<\/p>\s*<\/div>/g;
  
  // Remove AI Voice Intake block
  // lines 2852-2868 approx
  const block2Regex = /<div>\s*<strong\s*style="color: var\(--navy\); display: block; margin-bottom: 0\.25rem"\s*>AI Voice Intake<\/strong>\s*<p\s*style="[\s\S]*?"\s*>\s*Capture basic service requests[\s\S]*?<\/p>\s*<\/div>/g;

  // SMS workflows in Pricing
  const smsWorkflowsRegex = /<li class="pro-plus-feature">\s*SMS workflows\s*<svg[\s\S]*?<\/svg>\s*<\/li>/g;
  const smsWorkflowsAddsRegex = /<li style="display: flex; align-items: flex-start; gap: 0\.5rem"><svg[\s\S]*?>[\s\S]*?<\/polyline><\/svg>SMS Workflows \(credits apply\)<\/li>/i;
  
  // Flat Upgrade Business Number
  const flatUpgradeRegex = /<li style="display: flex; align-items: flex-start; gap: 0\.5rem"><svg[\s\S]*?><\/svg><strong>\$10\/mo<\/strong>&nbsp; ServTrax Business Number<\/li>/i;
  const flatUpgradeFallbackRegex = /<li style="display: flex; align-items: flex-start; gap: 0\.5rem"><strong>\$10\/mo<\/strong>&nbsp; ServTrax Business Number<\/li>/i;

  let newHtml = html
    .replace(block1Regex, '')
    .replace(block2Regex, '')
    .replace(smsWorkflowsRegex, '')
    .replace(smsWorkflowsAddsRegex, '')
    .replace(flatUpgradeRegex, '')
    .replace(flatUpgradeFallbackRegex, '');

  if (newHtml !== html) {
    fs.writeFileSync(filePath, newHtml, 'utf8');
    console.log('Removed phone/voice from ' + file);
  }
});
