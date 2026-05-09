import fs from 'fs';

const htmlFiles = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

for (const file of htmlFiles) {
  let content = fs.readFileSync(`servtrax-product-site/${file}`, 'utf8');

  // Remove Payment processing: 1% from Starter tier
  const regex = /^\s*<li>Payment processing: 1%<\/li>\s*$/gm;
  content = content.replace(regex, '');

  fs.writeFileSync(`servtrax-product-site/${file}`, content);
}
console.log("Removed 1% fee from tier descriptions because it's now in FAQ.");
