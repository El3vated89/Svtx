import fs from 'fs';

let script = fs.readFileSync('servtrax-product-site/script.js', 'utf8');

// I will just replace `});\n\n  \n\n  const indBtn` with just the indBtn stuff.
script = script.replace(/}\);\s+const indBtn/, '  const indBtn');
fs.writeFileSync('servtrax-product-site/script.js', script);
console.log("Syntx fixed round 2!");
