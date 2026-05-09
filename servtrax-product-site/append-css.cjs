const fs = require('fs');
let css = fs.readFileSync('servtrax-product-site/styles.css', 'utf8');

css += `
@media (max-width: 900px) {
  .pricing-intro-badge {
    position: relative;
    top: auto;
    right: auto;
    margin-bottom: 2rem;
    text-align: left;
    display: inline-block;
  }
  .pricing-intro-badge h4 {
    justify-content: flex-start;
  }
  .pricing-section-container .section-header h2 {
    font-size: 2rem !important;
    align-items: flex-start !important;
    flex-direction: column !important;
  }
  .pricing-section-container .section-header h2 svg {
    margin-bottom: 0.5rem;
  }
}
`;

fs.writeFileSync('servtrax-product-site/styles.css', css);
