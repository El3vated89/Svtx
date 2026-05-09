const fs = require('fs');
let css = fs.readFileSync('servtrax-product-site/styles.css', 'utf8');

css += `
.footer-grid {
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}
@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: left;
  }
}
`;

fs.writeFileSync('servtrax-product-site/styles.css', css);
