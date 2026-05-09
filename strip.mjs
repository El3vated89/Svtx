import fs from 'fs';

let content = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

// Strip out existing mistakenly added view strings anywhere:
content = content.replace(/<div style="font-size: 0\.85rem; font-weight: 600; color: var\(--primary\); margin-top: 0\.75rem;">View ServTrax for [^<]+ &rarr;<\/div>/g, '');

fs.writeFileSync('servtrax-product-site/index.html', content, 'utf8');
