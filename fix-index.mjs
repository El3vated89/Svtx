import fs from 'fs';

// Get the current broken index.html to extract the top header part
const broken = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

// The good top part is from the start up to the workflow-types section (line 425)
const topPart = broken.substring(0, broken.indexOf('<section class="section bg-light" id="workflow-types">'));

// The bottom part starting from #features is identical in all files. Let's pull it from industry-landscaping.html
const landscaping = fs.readFileSync('servtrax-product-site/industry-landscaping.html', 'utf8');
const featuresStartIdx = landscaping.indexOf('<section class="section" id="features">');
const bottomPart = landscaping.substring(featuresStartIdx);

const genericWorkflow = `
    <section class="section bg-light" id="workflow">
      <div class="container">
        <div class="section-header text-center">
          <h2>Track. Verify. Communicate. Get Paid.</h2>
          <p class="subheadline">
            The core flow for modern service professionals.
          </p>
        </div>
        <div class="grid grid-2">
          <div class="card large-card">
            <div class="large-card-header">
              <span class="step-num">1</span>
              <h3>Track</h3>
            </div>
            <p>
              Organize jobs, customers, routes, recurring services, and your
              daily work schedule in one simple view.
            </p>
          </div>
          <div class="card large-card">
            <div class="large-card-header">
              <span class="step-num">2</span>
              <h3>Verify</h3>
            </div>
            <p>
              Capture proof photos, job notes, and precise timestamps. Keep your
              work fully documented and protected.
            </p>
          </div>
          <div class="card large-card">
            <div class="large-card-header">
              <span class="step-num">3</span>
              <h3>Communicate</h3>
            </div>
            <p>
              Send clean customer updates, shareable proof links, and service
              messages. Reduce texting chaos.
            </p>
          </div>
          <div class="card large-card">
            <div class="large-card-header">
              <span class="step-num">4</span>
              <h3>Get Paid</h3>
            </div>
            <p>
              Track payment status, log expenses, send payment links, and always
              know exactly what you're owed.
            </p>
          </div>
        </div>
      </div>
    </section>
`;

const cardsHtml = `
    <section class="section" id="industries">
      <div class="container container-md">
        <div class="section-header text-center">
          <h2>Built for the Way Service Businesses Actually Work</h2>
          <p class="subheadline">
            ServTrax adapts to different service workflows — calendar jobs,
            route jobs, appointments, work orders, checklist jobs, projects, and
            rental jobs. Whether you mow lawns, clean homes, handle service
            calls, rent equipment, or manage contractor work, ServTrax helps you
            track the job, verify the work, communicate with customers, and get
            paid.
          </p>
        </div>
        <div class="grid grid-3">
          <a href="industry-landscaping.html" class="card problem-card" style="text-decoration: none; color: inherit; display: block; transition: transform 0.2s, box-shadow 0.2s;">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M12 12v9"></path><path d="M8 17l4 4 4-4"></path></svg>
            </div>
            <h3>Lawn Care & Landscaping</h3>
            <p>Route jobs, calendar jobs, quotes, photo proof, proof links, payment requests.</p>
          </a>
          <a href="industry-pressure-washing.html" class="card problem-card" style="text-decoration: none; color: inherit; display: block; transition: transform 0.2s, box-shadow 0.2s;">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path></svg>
            </div>
            <h3>Pressure Washing</h3>
            <p>Quotes, appointments, projects, photo proof, before/after photos, payment requests.</p>
          </a>
          <a href="industry-plumbing.html" class="card problem-card" style="text-decoration: none; color: inherit; display: block; transition: transform 0.2s, box-shadow 0.2s;">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"></path><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path><path d="M12 2v2"></path><path d="M12 22v-2"></path><path d="m17 20.66-1-1.73"></path><path d="M11 10.27 7 3.34"></path><path d="m20.66 17-1.73-1"></path><path d="m3.34 7 1.73 1"></path><path d="M14 12h8"></path><path d="M2 12h2"></path><path d="m20.66 7-1.73 1"></path><path d="m3.34 17 1.73-1"></path><path d="m17 3.34-1 1.73"></path><path d="m11 13.73-4 6.93"></path></svg>
            </div>
            <h3>Plumbers</h3>
            <p>Appointments, work orders, job notes, photo proof, payment requests, customer portal on Pro+.</p>
          </a>
          <a href="industry-handyman.html" class="card problem-card" style="text-decoration: none; color: inherit; display: block; transition: transform 0.2s, box-shadow 0.2s;">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path><path d="M7 21h10"></path><path d="M12 3v18"></path><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path></svg>
            </div>
            <h3>Handyman Services</h3>
            <p>Quotes, appointments, work orders, checklist jobs, projects, payment requests.</p>
          </a>
          <a href="industry-cleaning.html" class="card problem-card" style="text-decoration: none; color: inherit; display: block; transition: transform 0.2s, box-shadow 0.2s;">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21a8 8 0 0 1 13.292-6"></path><circle cx="10" cy="8" r="5"></circle><path d="m19 19 4-4"></path><path d="m19 15 4 4"></path></svg>
            </div>
            <h3>House Cleaners</h3>
            <p>Appointments, checklist jobs, job notes, proof links, email updates, payment requests.</p>
          </a>
          <a href="industry-contractors.html" class="card problem-card" style="text-decoration: none; color: inherit; display: block; transition: transform 0.2s, box-shadow 0.2s;">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line></svg>
            </div>
            <h3>Contractors</h3>
            <p>Projects, work orders, checklist jobs, quotes, photo proof, payment tracking on Starter+.</p>
          </a>
          <a href="industry-equipment-rentals.html" class="card problem-card" style="text-decoration: none; color: inherit; display: block; transition: transform 0.2s, box-shadow 0.2s;">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="2" y="2" rx="2"></rect><rect width="8" height="8" x="14" y="2" rx="2"></rect><rect width="8" height="8" x="2" y="14" rx="2"></rect><path d="m22 22-8-8"></path><path d="M14 22v-8h8"></path></svg>
            </div>
            <h3>Equipment Rentals</h3>
            <p>Rental jobs, appointments, quotes, photo proof, payment requests, equipment tracking on Pro+.</p>
          </a>
        </div>
        <div class="text-center mt-5" style="margin-top: 2rem;">
          <a href="#features" class="btn btn-outline">See All Features &rarr;</a>
        </div>
      </div>
    </section>
`;

const finalContent = topPart + cardsHtml + genericWorkflow + bottomPart;
fs.writeFileSync('servtrax-product-site/index.html', finalContent, 'utf8');

// Update standard dropdown
let text = fs.readFileSync('servtrax-product-site/index.html', 'utf8');
const dropDownSrc = `<div class="nav-dropdown-menu">
              <a href="industry-landscaping.html">Lawn Care & Landscaping</a>
              <a href="industry-plumbing.html">Plumbing</a>
              <a href="industry-hvac.html">HVAC</a>
              <a href="industry-cleaning.html">Cleaning Services</a>
              <a href="industry-pest.html">Pest Control</a>
            </div>`;
const dropDownDest = `<div class="nav-dropdown-menu">
              <a href="industry-landscaping.html">Lawn Care & Landscaping</a>
              <a href="industry-plumbing.html">Plumbing</a>
              <a href="industry-cleaning.html">Cleaning Services</a>
              <a href="industry-hvac.html">HVAC</a>
              <a href="industry-pest.html">Pest Control</a>
              <a href="industry-pressure-washing.html">Pressure Washing</a>
              <a href="industry-handyman.html">Handyman Services</a>
              <a href="industry-contractors.html">Contractors</a>
              <a href="industry-equipment-rentals.html">Equipment Rentals</a>
            </div>`;
text = text.replace(dropDownSrc, dropDownDest);
fs.writeFileSync('servtrax-product-site/index.html', text, 'utf8');

console.log("SUCCESS fixed");
