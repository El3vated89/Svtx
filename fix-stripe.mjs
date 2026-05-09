import fs from 'fs';

const htmlFiles = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

const oldFeatureText = `Payment & Expense tracking`;
const newFeatureContent = `<div style="display: flex; flex-direction: column;">
              <span>Built-in Payment Collection</span>
              <span style="font-size: 0.75rem; color: var(--gray); font-weight: 400; margin-top: 0.2rem;">Powered by Stripe. *Standard processing fees apply.</span>
            </div>`;

for (const file of htmlFiles) {
  let content = fs.readFileSync(`servtrax-product-site/${file}`, 'utf8');
  
  // Replace the simple text inside the feature list with the new detailed one
  // In the feature-list grid:
  const regex = /<polyline points="20 6 9 17 4 12"><\/polyline>\s*<\/svg>\s*Payment \& Expense tracking\s*<\/div>/g;
  
  if (content.match(regex)) {
    content = content.replace(regex, `<polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            ${newFeatureContent}
          </div>`);
  }

  const paymentLiRegex = /<polyline points="20 6 9 17 4 12"><\/polyline>\s*<\/svg>\s*Payment \& Expense tracking\s*<\/li>/g;
  if (content.match(paymentLiRegex)) {
      content = content.replace(paymentLiRegex, `<polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <div style="display: flex; flex-direction: column; line-height: 1.2;">
                  <span>Built-in Payment Collection</span>
                  <span style="font-size: 0.75rem; color: var(--gray); font-weight: 400; margin-top: 0.2rem;">Powered by Stripe. *Standard processing fees apply.</span>
                </div>
              </li>`);
  }
  
  const workflowRegex = /<p>\s*Track payment status, log expenses, send payment links, and always\s*know exactly what you're owed.\s*<\/p>/g;
  if (content.match(workflowRegex)) {
      content = content.replace(workflowRegex, `<p>
              Track payment status, log expenses, send payment links, and always
              know exactly what you're owed.
            </p>
            <p style="font-size: 0.75rem; color: var(--gray); margin-top: 0.5rem; font-weight: normal; line-height: 1.2;">
              *Payment collection powered by Stripe. Standard processing fees apply.
            </p>`);
  }
  
  fs.writeFileSync(`servtrax-product-site/${file}`, content);
}

console.log("Stripe features added.");
