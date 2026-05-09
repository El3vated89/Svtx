const fs = require('fs');
let css = fs.readFileSync('servtrax-product-site/styles.css', 'utf8');

css += `
.features-breakdown {
  margin-top: 2rem;
}
.features-breakdown .feature-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  background-color: var(--white);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-sm);
}
.features-breakdown .feature-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}
`;

fs.writeFileSync('servtrax-product-site/styles.css', css);
