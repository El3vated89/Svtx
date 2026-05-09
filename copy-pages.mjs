import fs from 'fs';

const industries = [
  { id: 'landscaping', name: 'Lawn Care & Landscaping', title: 'Landscaping Management Software' },
  { id: 'cleaning', name: 'Cleaning Services', title: 'Cleaning Business Software' },
  { id: 'plumbing', name: 'Plumbing', title: 'Plumbing Service Software' },
  { id: 'hvac', name: 'HVAC', title: 'HVAC Contractor Software' },
  { id: 'pest', name: 'Pest Control', title: 'Pest Control Software' },
];

const template = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

industries.forEach((ind) => {
  let content = template.replace(
    '<title>ServTrax | Track, Verify, and Get Paid Faster</title>',
    `<title>ServTrax | ${ind.title}</title>`
  );
  
  content = content.replace(
    'All-in-one for service pros',
    `All-in-one for ${ind.name}`
  );
  
  content = content.replace(
    'Control the Office.<br />Guide the Field.<br /><span\n              class="text-primary"\n              >Don\'t Miss a Thing.</span\n            >',
    `Control the Office.<br />Guide the Field.<br /><span\n              class="text-primary"\n              >Grow Your ${ind.name} Business.</span\n            >`
  );
  
  fs.writeFileSync(`servtrax-product-site/industry-${ind.id}.html`, content, 'utf8');
});

console.log('Done!');
