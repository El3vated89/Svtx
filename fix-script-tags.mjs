import fs from 'fs';
import path from 'path';

const files = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

for (const file of files) {
  const filePath = path.join('servtrax-product-site', file);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace('<script src="script.js"></script>', '<script type="module" src="./script.js"></script>');
  fs.writeFileSync(filePath, content);
}
console.log('Fixed script tags');
