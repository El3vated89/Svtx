const fs = require('fs');
const html = fs.readFileSync('servtrax-product-site/index.html', 'utf8');
const tableStartIdx = html.indexOf('<div class="table-responsive">');
const tableEndIdx = html.indexOf('</table>', tableStartIdx) + 8;
const tableHtml = html.substring(tableStartIdx, tableEndIdx);

const rows = tableHtml.match(/<tr[\s\S]*?<\/tr>/g);
rows.forEach(r => {
  const labelMatch = r.match(/<td>([^<]*)<\/td>/);
  if (labelMatch) {
    const isChecks = r.match(/Not included|Unlimited|7-DAY TRIAL|table-icon check/g) || [];
    console.log(labelMatch[1].trim(), '=>', isChecks.join(', '));
  }
});
