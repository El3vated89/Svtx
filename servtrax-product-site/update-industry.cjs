const fs = require('fs');
const path = require('path');

const industryData = {
  'industry-landscaping.html': {
    title: 'ServTrax for Lawn Care & Landscaping',
    desc: 'Run routes, capture proof photos, send proof links, manage recurring service, and get paid faster with ServTrax.',
    testimonial: '"ServTrax made it easier to prove which lawns were finished and send customers updates without rewriting texts all day."',
    author: 'Mike R., Lawn Care Owner'
  },
  'industry-plumbing.html': {
    title: 'ServTrax for Plumbing Businesses',
    desc: 'Track plumbing jobs, work orders, proof photos, customer updates, and payment-ready workflows from the field.',
    testimonial: '"We can finally attach proof photos and job notes instantly from the field. It makes invoicing and updating the customer completely painless."',
    author: 'David S., Plumbing Services'
  },
  'industry-cleaning.html': {
    title: 'ServTrax for Cleaning Services',
    desc: 'Manage recurring cleanings, checklists, proof photos, customer notes, and payment-ready updates with ServTrax.',
    testimonial: '"We use checklists and proof photos so customers know exactly what was done before we leave. It’s reduced complaints to zero."',
    author: 'Sarah L., Owner'
  },
  'industry-hvac.html': {
    title: 'ServTrax for HVAC Service Businesses',
    desc: 'Organize HVAC appointments, maintenance visits, job proof, customer communication, and service history in ServTrax.',
    testimonial: '"ServTrax keeps our techs on schedule and automates the follow-up messages for maintenance plans. A massive time saver."',
    author: 'Marcus T., HVAC Operations'
  },
  'industry-pest.html': {
    title: 'ServTrax for Pest Control',
    desc: 'Track recurring pest routes, treatments, service notes, proof photos, customer reminders, and payments with ServTrax.',
    testimonial: '"Sending proof links after treatments gives our customers peace of mind and proves our team was actually there doing the work."',
    author: 'Elena G., Pest Control Manager'
  },
  'industry-pressure-washing.html': {
    title: 'ServTrax for Pressure Washing',
    desc: 'Schedule wash jobs, capture before-and-after proof, send proof links, request reviews, and get paid faster.',
    testimonial: '"Before-and-after proof links helped us look more professional, resolve disputes instantly, and get paid faster."',
    author: 'Jason W., Pressure Washing Pro'
  },
  'industry-handyman.html': {
    title: 'ServTrax for Handyman Services',
    desc: 'Track small jobs, punch lists, photos, customer notes, proof links, and payment-ready workflows from one mobile app.',
    testimonial: '"Having all my job photos, client notes, and payment requests in one app means I spend less time doing admin work at night."',
    author: 'Tom H., Local Handyman'
  },
  'industry-contractors.html': {
    title: 'ServTrax for Contractors',
    desc: 'Manage projects, work orders, proof photos, customer updates, job history, and payment-ready workflows without CRM bloat.',
    testimonial: '"Finally, a tool that focuses on dispatching, proof of work, and payments without the confusing bloat of a massive CRM."',
    author: 'Chris M., General Contractor'
  },
  'industry-equipment-rentals.html': {
    title: 'ServTrax for Equipment Rentals',
    desc: 'Track rental jobs, delivery and pickup tasks, condition photos, customer notes, and payment-ready records with ServTrax.',
    testimonial: '"Tracking equipment delivery condition with photo proof links has completely eliminated damage disputes with our renters."',
    author: 'Amanda K., Rental Services'
  }
};

const dir = 'servtrax-product-site';
Object.keys(industryData).forEach(filename => {
  const p = path.join(dir, filename);
  if (!fs.existsSync(p)) return;
  
  let html = fs.readFileSync(p, 'utf8');
  
  // Update Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${industryData[filename].title}</title>`);
  
  // Update Meta Description
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"/i, `<meta name="description" content="${industryData[filename].desc}"`);

  // Add Testimonial block if not already added
  if (!html.includes('id="industry-testimonial"')) {
    const testimonialHTML = `
    <section class="section pt-4 pb-4" id="industry-testimonial">
      <div class="container container-md text-center">
        <p class="text-gray" style="text-transform: uppercase; letter-spacing: 1px; font-weight: 600; font-size: 0.85rem; margin-bottom: 1.5rem">
          Loved by Service Professionals
        </p>
        <div class="side-scroll-container">
          <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="color: #f59e0b; margin-bottom: 0.5rem; font-size: 1.25rem">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p style="font-size: 0.95rem; font-style: italic; color: var(--navy); line-height: 1.5">
              ${industryData[filename].testimonial}
            </p>
            <div style="margin-top: 1rem; font-weight: bold; color: var(--navy)">- ${industryData[filename].author}</div>
          </div>
        </div>
      </div>
    </section>
    `;
    
    // Insert before standard cta-strip
    html = html.replace(/<section\s+class="section cta-strip[^>]*>/, match => testimonialHTML + match);
  }

  // Write changes
  fs.writeFileSync(p, html, 'utf8');
  console.log('Updated metadata + testimonial for ' + filename);
});
