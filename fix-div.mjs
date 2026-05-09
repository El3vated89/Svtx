import fs from 'fs';
import path from 'path';

const files = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

const target = `Should I send batch payment reminders for the missed payments?\n            </div>\n            </div>`;
const replacement = `Should I send batch payment reminders for the missed payments?\n            </div>`;

for (const file of files) {
  let content = fs.readFileSync(path.join('servtrax-product-site', file), 'utf8');

  if (content.includes(target)) {
    content = content.replace(target, replacement);
    fs.writeFileSync(path.join('servtrax-product-site', file), content);
  }
}
console.log("Fixed double divs");
