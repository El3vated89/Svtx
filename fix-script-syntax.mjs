import fs from 'fs';

let script = fs.readFileSync('servtrax-product-site/script.js', 'utf8');

// I will just read all lines, find the last `});` and the line 201 `});` and adjust them.
const lines = script.split('\n');

// Find the line that is exactly '});' before the inderted indBtn block.
let lastIndex = lines.lastIndexOf('});');

// Since the file got corrupted, let's just do a clean regex repair.
// We know all the custom indBtn logic. Let's just remove it and re-add it at the end of the DOMContentLoaded block.

const cleanScript = script.replace(/const indBtn = document\.getElementById[\s\S]*$/, '});');

const fixedScript = cleanScript.replace(/}\);$/, `

  const indBtn = document.getElementById('mobile-industries-btn');
  const indList = document.getElementById('mobile-industries-list');
  const indIcon = document.getElementById('mobile-industries-icon');
  
  if (indBtn && indList) {
    indBtn.addEventListener('click', () => {
      indList.classList.toggle('hidden');
      if (!indList.classList.contains('hidden')) {
        indList.style.display = 'flex';
        indIcon.style.transform = 'rotate(180deg)';
      } else {
        indList.style.display = 'none';
        indIcon.style.transform = 'rotate(0deg)';
      }
    });
  }
});`);

fs.writeFileSync('servtrax-product-site/script.js', fixedScript);
console.log("Syntax fixed!");
