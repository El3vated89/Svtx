import fs from 'fs';
import path from 'path';

const seoData = {
  'industry-landscaping.html': {
    title: 'ServTrax for Lawn Care & Landscaping',
    description: 'Track routes, capture proof photos, send proof links, communicate with customers, and get paid faster with ServTrax.'
  },
  'industry-pressure-washing.html': {
    title: 'ServTrax for Pressure Washing',
    description: 'Schedule wash jobs, capture before/after proof photos, send payment-ready updates, and manage your pressure washing business efficiently.'
  },
  'industry-plumbing.html': {
    title: 'ServTrax for Plumbing',
    description: 'Track plumbing service calls, work orders, proof, and customer updates directly from the field with ServTrax.'
  },
  'industry-handyman.html': {
    title: 'ServTrax for Handyman Services',
    description: 'Keep small jobs, punch lists, photos, material notes, and payments organized for your handyman business.'
  },
  'industry-cleaning.html': {
    title: 'ServTrax for Cleaning Services',
    description: 'Manage recurring cleanings, checklists, before/after proof photos, and customer updates for your cleaning service.'
  },
  'industry-contractors.html': {
    title: 'ServTrax for Contractors',
    description: 'Track construction projects, work orders, proof photos, customer updates, and payment progress for independent contractors.'
  },
  'industry-equipment-rentals.html': {
    title: 'ServTrax for Equipment Rentals',
    description: 'Track rental jobs, delivery/pickup tasks, equipment condition photos, and payment-ready records with ServTrax.'
  },
  'industry-hvac.html': {
    title: 'ServTrax for HVAC Services',
    description: 'Organize HVAC service visits, maintenance plans, work orders, and customer communication in one app.'
  },
  'industry-pest.html': {
    title: 'ServTrax for Pest Control',
    description: 'Track recurring pest routes, service proof, treatment notes, and automated customer reminders.'
  }
};

for (const [filename, data] of Object.entries(seoData)) {
  const filePath = path.join('servtrax-product-site', filename);
  if (!fs.existsSync(filePath)) continue;
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  content = content.replace(/<title>.*?<\/title>/, '<title>' + data.title + '</title>');
  
  if (content.match(/<meta\s+name="description"\s+content="[^"]*"/)) {
    content = content.replace(/<meta\s+name="description"\s+content="[^"]*"/, '<meta name="description" content="' + data.description + '"');
  } else {
    // Should not happen as we already injected them, but just in case
    content = content.replace('</title>', '</title>\n    <meta name="description" content="' + data.description + '" />');
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
}

console.log("Updated SEO metadata for industry pages");
