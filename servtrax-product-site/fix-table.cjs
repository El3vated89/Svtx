const fs = require('fs');

const svgCheck = '<svg viewBox="0 0 24 24" fill="none" class="table-icon check" stroke="#059669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
const svgCross = '<svg viewBox="0 0 24 24" fill="none" class="table-icon cross" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>';

let html = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

// The block we want to replace starts at <tbody> after <table class="comparison-table"> and ends at </tbody>
const tableStartIdx = html.indexOf('<div class="table-responsive">');
const tableEndIdx = html.indexOf('</table>', tableStartIdx);

if (tableStartIdx !== -1 && tableEndIdx !== -1) {
    let tableHtml = html.substring(tableStartIdx, tableEndIdx);
    
    // Checkmarks
    tableHtml = tableHtml.replace(/<td>Included<\/td>/g, `<td><div class="icon-container">${svgCheck}<span class="mobile-label">Included</span></div></td>`);
    tableHtml = tableHtml.replace(/<td><strong>Included<\/strong><\/td>/g, `<td><div class="icon-container">${svgCheck}<span class="mobile-label">Included</span></div></td>`);
    
    // Crosses
    tableHtml = tableHtml.replace(/<td class="text-gray" style="opacity: 0.5">Not included<\/td>/g, `<td><div class="icon-container text-gray">${svgCross}<span class="mobile-label">Not included</span></div></td>`);
    
    // Other
    tableHtml = tableHtml.replace(/<td>Unlimited<\/td>/g, `<td><div class="text-xs font-semibold">UNLIMITED</div></td>`);
    tableHtml = tableHtml.replace(/<td>7-day trial<\/td>/g, `<td><div class="text-xs font-semibold" style="color:var(--primary)">7-DAY TRIAL</div></td>`);

    html = html.substring(0, tableStartIdx) + tableHtml + html.substring(tableEndIdx);
    
    fs.writeFileSync('servtrax-product-site/index.html', html);
    console.log("Updated HTML");
} else {
    console.log("Table not found");
}
