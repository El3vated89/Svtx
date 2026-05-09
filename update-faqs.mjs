import fs from 'fs';

const htmlFiles = fs.readdirSync('servtrax-product-site').filter(f => f.endsWith('.html'));

const faq1 = `
          <div class="faq-item">
            <button class="faq-toggle" aria-expanded="false">
              <span class="faq-question">What are the payment processing fees?</span>
              <svg
                class="faq-chevron"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            <div class="faq-content">
              <p>
                Payment collection is powered by Stripe. Standard Stripe processing fees apply to all transactions. For the Starter ($9.99) and Pro ($19.99) plans, there is an additional 1% ServTrax transaction fee. The Ultimate ($30.00) plan does not have this 1% fee, so you only pay standard Stripe fees.
              </p>
            </div>
          </div>`;

const faq2 = `
          <div class="faq-item">
            <button class="faq-toggle" aria-expanded="false">
              <span class="faq-question">Can I manually record payments?</span>
              <svg
                class="faq-chevron"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            <div class="faq-content">
              <p>
                Yes! On the Starter ($9.99) and higher plans, you can manually record payments received by cash, check, or external payment methods without incurring any processing fees.
              </p>
            </div>
          </div>`;

for (const file of htmlFiles) {
  let content = fs.readFileSync(`servtrax-product-site/${file}`, 'utf8');

  // Remove the old feature from the $30 tier
  const regex = /<li class="pro-plus-feature">\s*Payment processing: Stripe fees only\s*<\/li>/;
  content = content.replace(regex, '');

  // Add the new FAQs right before the closing div of faq-list
  const endFaqList = /<\/div>\s*<\/div>\s*<\/section>\s*<section class="section signup-section"/;
  if (content.match(endFaqList)) {
    content = content.replace(endFaqList, `${faq1}${faq2}\n        </div>\n      </div>\n    </section>\n    <section class="section signup-section"`);
  } else {
    // Other pages might not have signup-section right after faq, so let's aim for end of faq-list
    // Find the end of the last faq-item content and insert it.
    // The previous regex works since everything has signup-section. Let's check:
    const endOfFaqListRegex = /<\/div>\s*<\/div>\s*<\/section>\s*<footer class="footer">/;
    if (content.match(endOfFaqListRegex)) {
        content = content.replace(endOfFaqListRegex, `${faq1}${faq2}\n        </div>\n      </div>\n    </section>\n    <footer class="footer">`);
    } else {
        // Fallback: replace the last faq item closing tags
        const fallbackRegex = /<span class="faq-question">Who is ServTrax for\?<\/span>[\s\S]*?<\/div>\s*<\/div>/;
        content = content.replace(fallbackRegex, (match) => {
           return match + faq1 + faq2;
        });
    }
  }

  fs.writeFileSync(`servtrax-product-site/${file}`, content);
}

console.log("Pricing tiers updated and FAQs added.");
