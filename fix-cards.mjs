import fs from 'fs';

let content = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

const idMap = {
  'Pressure Washing': 'industry-pressure-washing.html',
  'Plumbers': 'industry-plumbing.html',
  'Handyman Services': 'industry-handyman.html',
  'House Cleaners': 'industry-cleaning.html',
  'Contractors': 'industry-contractors.html',
  'Equipment Rentals': 'industry-equipment-rentals.html',
};

// For safety, let's fix the broken SVGs. I guess I'll just use the icons from my existing memory or write a regex to wrap.
// Wait! Instead of fixing the mess, I can copy the original cards from industry-landscaping.html which has the original HTML!
let originalContent = fs.readFileSync('servtrax-product-site/industry-landscaping.html', 'utf8');
const startTag = '<div class="grid grid-3">';
const endTag = '<div class="text-center mt-5" style="margin-top: 2rem;">';
const originalGrid = originalContent.substring(originalContent.indexOf(startTag), originalContent.indexOf(endTag));

// Remove the lawn care card since we did it manually earlier? Actually, let's just re-wrap all of them.
let newGrid = originalGrid.replace(/<div class="card problem-card">/g, '<div class="card problem-card">');

// We will change `<div class="card problem-card">` to `<a href="..." ...>` and `</div>\n          </div>` to `</a>` at the end... Wait, each card ends with `</p>\n          </div>`. Let's just do it cleanly.

let finalGrid = originalGrid;

finalGrid = finalGrid.replace(
  /<div class="card problem-card"([^>]*)>([\s\S]*?)<h3>(.*?)<\/h3>([\s\S]*?)<\/div>/g,
  (match, attrs, beforeH3, h3Text, afterH3) => {
    let link = '#';
    if (h3Text === 'Lawn Care & Landscaping') link = 'industry-landscaping.html';
    if (h3Text === 'Pressure Washing') link = 'industry-pressure-washing.html';
    if (h3Text === 'Plumbers') link = 'industry-plumbing.html';
    if (h3Text === 'Handyman Services') link = 'industry-handyman.html';
    if (h3Text === 'House Cleaners') link = 'industry-cleaning.html';
    if (h3Text === 'Contractors') link = 'industry-contractors.html';
    if (h3Text === 'Equipment Rentals') link = 'industry-equipment-rentals.html';

    return `<a href="${link}" class="card problem-card" style="text-decoration: none; color: inherit; display: block; transition: transform 0.2s, box-shadow 0.2s;">${beforeH3}<h3>${h3Text}</h3>${afterH3}</a>`;
  }
);

content = content.substring(0, content.indexOf(startTag)) + finalGrid + content.substring(content.indexOf(endTag));

fs.writeFileSync('servtrax-product-site/index.html', content, 'utf8');
console.log('Fixed index cards');
