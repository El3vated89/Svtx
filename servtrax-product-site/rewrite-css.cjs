const fs = require('fs');
let css = fs.readFileSync('servtrax-product-site/styles.css', 'utf8');

const startIdx = css.indexOf('/* Table */');
const endIdx = css.indexOf('/* Form */');

if (startIdx > -1 && endIdx > -1) {
  css = css.substring(0, startIdx) + css.substring(endIdx);
  fs.writeFileSync('servtrax-product-site/styles.css', css);
  console.log("CSS modified successfully.");
} else {
  console.log("Could not find CSS boundaries.");
}
