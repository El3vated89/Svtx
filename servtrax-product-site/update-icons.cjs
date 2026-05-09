const fs = require('fs');
const path = require('path');

const icons = {
  'Lawn Care': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 22l10-10"></path></svg>`,
  'Pressure Washing': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7 2.9 7 2.9s-2.28 6.16-2.28 6.16C3.57 10 3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"></path><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 4 2 7 2 7s1.3-1.2 3.2-1.2c1.9 0 3.8 2.2 3.8 4.7 0 2.6-2.1 4.7-4.7 4.7-2.6 0-4.7-2.1-4.7-4.7 0-1.3.5-2.5 1.3-3.4l-2.34-3.52z"></path></svg>`,
  'Plumbing': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
  'Handyman': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"></path><path d="M17.64 15 22 10.64"></path><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16 4.6l-2.8 2.8-3.6-3.6L7.5 5.9l3.6 3.6-2.8 2.8 2.75 2.75c.85 0 1.65.33 2.25.93l1.25 1.25"></path></svg>`,
  'Cleaning': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg>`,
  'Contractor': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"></path><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"></path><path d="M4 15v-3a6 6 0 0 1 6-6h0"></path><path d="M14 6h0a6 6 0 0 1 6 6v3"></path></svg>`,
  'Equipment': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"></path><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h2"></path><circle cx="7.5" cy="17.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>`,
  'HVAC': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10 20-4-4 4-4"/><path d="m14 4 4 4-4 4"/><path d="m4 14 4-4-4-4"/><path d="m20 10-4 4 4 4"/><path d="M12 22V2"/><path d="M22 12H2"/><path d="m4.93 19.07 14.14-14.14"/><path d="m19.07 19.07-14.14-14.14"/></svg>`,
  'Pest': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M17.47 9c1.93-.2 3.53-1.9 3.53-4"/><path d="M8 14H4"/><path d="M20 14h-4"/><path d="M9 18l-3 3"/><path d="M15 18l3 3"/></svg>`,
};

const fileMap = {
  'industry-landscaping.html': 'Lawn Care',
  'industry-pressure-washing.html': 'Pressure Washing',
  'industry-plumbing.html': 'Plumbing',
  'industry-handyman.html': 'Handyman',
  'industry-cleaning.html': 'Cleaning',
  'industry-contractors.html': 'Contractor',
  'industry-equipment-rentals.html': 'Equipment',
  'industry-hvac.html': 'HVAC',
  'industry-pest.html': 'Pest'
}

let idxPath = path.join('servtrax-product-site', 'index.html');
let html = fs.readFileSync(idxPath, 'utf8');

// A simple way to replace them in index.html is by looking for the anchor href
Object.keys(fileMap).forEach(k => {
   const svgReplacement = icons[fileMap[k]];
   // Regex to find the <a href="industry-...html">...<svg...</svg>...<h3>
   // The problem is we need to match from <a href="industry-name.html" down to <svg... then replace it.
   const re = new RegExp(`href="\\s*${k}\\s*"[\\s\\S]*?<svg[\\s\\S]*?<\\/svg>`, 'i');
   html = html.replace(re, match => {
       return match.replace(/<svg[\s\S]*?<\/svg>/i, svgReplacement);
   });
});

fs.writeFileSync(idxPath, html, 'utf8');
console.log('Updated index.html icons');

// Now update the individual industry page hero icons
Object.keys(fileMap).forEach(k => {
   let ipath = path.join('servtrax-product-site', k);
   if (!fs.existsSync(ipath)) return;
   
   let ihtml = fs.readFileSync(ipath, 'utf8');
   const svgReplacement = icons[fileMap[k]].replace('class="lucide-icon text-primary"', 'class="lucide-icon text-primary hero-icon"');
   
   // Replace the first <svg> after "hero left" or similar
   // In hero, we usually have <div class="hero-icon-container"> or similar, or just replace the first SVG that has lucide-icon
   const r = /<svg\s+xmlns="http:\/\/www\.w3\.org\/2000\/svg"\s+width="64"[\s\S]*?<\/svg>/i;
   // if width is 64, let's inject width 64 into the new svg
   const finalSvg = svgReplacement.replace('width="24" height="24"', 'width="64" height="64"');
   ihtml = ihtml.replace(r, finalSvg);
   
   fs.writeFileSync(ipath, ihtml, 'utf8');
});
console.log('Updated individual industry pages icons');

