import fs from 'fs';

const industriesData = [
  {
    id: 'landscaping',
    name: 'Lawn Care & Landscaping',
    title: 'Landscaping Management Software',
    heroTagline: 'Grow Your Landscaping Business.',
    customIntro: 'Lawn care and landscaping businesses face unique challenges. Weather delays ruin schedules, customers dispute if you actually showed up, and chasing down payments after mowing takes up your evenings.',
    customSolution: 'ServTrax is built to adapt to the realities of route-based outdoor work.',
    feature1Title: 'Live Route Tracking',
    feature1Desc: 'Visualize your daily lawn cuts, tree trimmings, or mulching stops on a map. Reorder stops on the fly when rain hits.',
    feature2Title: 'Visual Proof of Trim',
    feature2Desc: 'Did they claim you left grass clippings? Show them the timestamped after-photo. Never argue with a client again.',
    feature3Title: 'Automated "Finished" Texts',
    feature3Desc: 'When the tech completes the route stop, ServTrax can automatically trigger a text with a payment link and a photo of the completed lawn.',
    
    step1Title: 'Plan the Route',
    step1Desc: 'Set repeating weekly or bi-weekly mowing schedules. Visualize all stops in the live dispatcher map.',
    step2Title: 'Snap Proof Photos',
    step2Desc: 'Crew members take a quick photo of the finished yard. No more "you didn\'t show up" disputes.',
    step3Title: 'Notify the Homeowner',
    step3Desc: 'Send a template text: "Your lawn has been cut! See it here [Link] and pay online."',
    step4Title: 'Get Paid Instantly',
    step4Desc: 'Homeowners pay directly from the proof link while the crew is driving to the next stop.'
  },
  {
    id: 'cleaning',
    name: 'Cleaning Services',
    title: 'Cleaning Business Software',
    heroTagline: 'Scale Your Cleaning Business.',
    customIntro: 'Managing a cleaning business means juggling custom client checklists, handling access codes, and proving to clients that the job was done perfectly without damaging anything.',
    customSolution: 'ServTrax gives cleaners the structure they need to deliver 5-star service every time.',
    feature1Title: 'Digital Checklists',
    feature1Desc: 'Create specific checklists for each property (e.g., Deep Clean vs Standard). Ensure staff never miss a baseboard or fan.',
    feature2Title: 'Pre-existing Damage Proof',
    feature2Desc: 'Catch a broken vase before you start? Snap a photo immediately so you are protected from false damage claims.',
    feature3Title: 'Client Portal Logs',
    feature3Desc: 'Give your high-end clients or AirBnb owners a portal to see timestamps and photos of every completed clean.',
    
    step1Title: 'Assign the Job',
    step1Desc: 'Schedule recurring cleans. Add property access codes and custom checklists directly to the job notes.',
    step2Title: 'Check It Off',
    step2Desc: 'Staff check off rooms as they go and take "after" photos showing shining countertops and made beds.',
    step3Title: 'Send the Update',
    step3Desc: 'Trigger a text: "The house is sparkling! Check out the pictures and your invoice here [Link]."',
    step4Title: 'Collect the Fee',
    step4Desc: 'Clients pay their invoice directly from their phone, keeping cash flow steady.'
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    title: 'Plumbing Service Software',
    heroTagline: 'Modernize Your Plumbing Business.',
    customIntro: 'Plumbing involves unpredictable service calls, quoting expensive jobs right in front of the customer, and making sure techs know exactly what they are walking into.',
    customSolution: 'ServTrax empowers plumbers to build trust with visual evidence and transparent communication.',
    feature1Title: 'Visual Quoting',
    feature1Desc: 'Take photos of the broken pipe or water heater, and text the customer the visual proof alongside their repair options.',
    feature2Title: 'Emergency Dispatch',
    feature2Desc: 'See where all your vans are on the map and instantly dispatch the closest plumber when an emergency call comes in.',
    feature3Title: 'Expense & Part Tracking',
    feature3Desc: 'Log the cost of valves, PVC, or water heaters directly to the job card to calculate real margins.',
    
    step1Title: 'Dispatch the Tech',
    step1Desc: 'Assign an emergency call. The customer gets an "On my way" text with arrival time.',
    step2Title: 'Document the Problem',
    step2Desc: 'The plumber snaps a photo of the leak. They build a quote referencing the visual problem.',
    step3Title: 'Share and Approve',
    step3Desc: 'The homeowner reviews the proof link and approves the quote while at work.',
    step4Title: 'Fix and Finalize',
    step4Desc: 'Upload a picture of the repaired pipe, mark complete, and collect the digital payment immediately.'
  },
  {
    id: 'hvac',
    name: 'HVAC',
    title: 'HVAC Contractor Software',
    heroTagline: 'Empower Your HVAC Techs.',
    customIntro: 'HVAC relies on complex maintenance histories, seasonal surges, and explaining highly technical repairs to homeowners who just want their AC working.',
    customSolution: 'ServTrax bridges the communication gap between technical HVAC repairs and homeowner peace of mind.',
    feature1Title: 'Equipment Histories',
    feature1Desc: 'Log details about the AC unit or furnace in the customer\'s profile to prepare your techs before they arrive.',
    feature2Title: 'Clear Technical Proof',
    feature2Desc: 'Homeowners don\'t know what a cracked heat exchanger is. Show them a photo of it so they confidently approve the replacement.',
    feature3Title: 'Maintenance Contracts',
    feature3Desc: 'Set up repeating service jobs for spring and fall tune-ups, ensuring your schedule stays full year-round.',
    
    step1Title: 'Schedule the Tune-up',
    step1Desc: 'Create seasonal maintenance jobs. Techs see customer history and unit specs before arrival.',
    step2Title: 'Perform the Inspection',
    step2Desc: 'Use an 18-point checklist. Snap photos of dirty coils or failing capacitors.',
    step3Title: 'Educate the Customer',
    step3Desc: 'Send a proof link displaying the failing parts alongside the quote for repair.',
    step4Title: 'Close the Ticket',
    step4Desc: 'Finalize the work order, update equipment notes, and capture remote or on-site payment.'
  },
  {
    id: 'pest',
    name: 'Pest Control',
    title: 'Pest Control Software',
    heroTagline: 'Streamline Your Pest Control Operations.',
    customIntro: 'Pest control requires strict chemical tracking, providing "proof of visit" when treating exteriors while no one is home, and managing complex repeating routes.',
    customSolution: 'ServTrax ensures every stop is perfectly documented and communicated to the property owner.',
    feature1Title: 'Proof of Visit',
    feature1Desc: 'Spraying the exterior while the customer is at work? A photo of the treated area proves you were there and did the job.',
    feature2Title: 'Chemical Application Logs',
    feature2Desc: 'Use custom fields on the job card to log exactly which treatments were used for compliance and customer history.',
    feature3Title: 'Trap & Bait Stations',
    feature3Desc: 'Set up step-by-step checklists to ensure techs inspect every physical bait station on the property without missing any.',
    
    step1Title: 'Map the Territory',
    step1Desc: 'Batch neighborhood sprays efficiently using the live route dispatcher.',
    step2Title: 'Treat & Document',
    step2Desc: 'The tech sprays the perimeter, logs chemical usage, and takes wide landscape photos as proof of presence.',
    step3Title: 'Automated "All Clear"',
    step3Desc: 'A template text fires: "Treatment complete. Your property is protected. View service log here: [Link]."',
    step4Title: 'Seamless Subscription Billing',
    step4Desc: 'Homeowners view the service report on their phone and pay their monthly or quarterly bill instantly.'
  },
  {
    id: 'pressure-washing',
    name: 'Pressure Washing',
    title: 'Pressure Washing Software',
    heroTagline: 'Power Wash More Driveways.',
    customIntro: 'Pressure washing requires quick quotes, visually proving results with before and after photos, and managing dense neighborhood routes.',
    customSolution: 'ServTrax empowers your crews to move fast and prove their quality digitally.',
    feature1Title: 'Before & After Proof',
    feature1Desc: 'Capture the muddy driveway and the sparkling clean result perfectly timestamped, proving your value to the customer.',
    feature2Title: 'Visual Quoting',
    feature2Desc: 'Snap a picture of the dirty siding and send the quote attached directly to the visual proof.',
    feature3Title: 'Neighborhood Routing',
    feature3Desc: 'Batch your jobs geographically so your truck spends less time driving and more time spraying.',
    
    step1Title: 'Send a Visual Quote',
    step1Desc: 'Customer agrees on the spot to siding, driveway, and roof cleaning packages.',
    step2Title: 'Treat the Area',
    step2Desc: 'Tech sets up, takes a "before" shot, and pressure washes the surface.',
    step3Title: 'Prove the Results',
    step3Desc: 'Take the "after" photo. The homeowner is texted a proof link with the comparison.',
    step4Title: 'Tap to Pay',
    step4Desc: 'Homeowner taps Apple Pay or enters a credit card instantly from the proof page.'
  },
  {
    id: 'handyman',
    name: 'Handyman Services',
    title: 'Handyman Business Software',
    heroTagline: 'Organize Your Handyman Work.',
    customIntro: 'Handymen handle a massive variety of small jobs, from drywall patches to installing ceiling fans, making quoting and tracking parts difficult.',
    customSolution: 'ServTrax provides the flexibility to quote, invoice, and prove your work on the fly.',
    feature1Title: 'On-the-Fly Quoting',
    feature1Desc: 'Generate a line-item quote with parts and labor while standing in the customer\'s kitchen.',
    feature2Title: 'Punch List Checklists',
    feature2Desc: 'Break down complex odd-jobs into a punch list so both you and the customer know exactly what is included.',
    feature3Title: 'Material Tracking',
    feature3Desc: 'Log receipts from the hardware store directly to the job card to calculate profitability.',
    
    step1Title: 'Review the Job List',
    step1Desc: 'Customer provides a list of 5 things to fix. You create a multi-step project in ServTrax.',
    step2Title: 'Track Parts & Time',
    step2Desc: 'Log the time spent on each task and attach hardware store receipts to the project.',
    step3Title: 'Share Project Status',
    step3Desc: 'Check off each item and snap photos so the customer sees the progress.',
    step4Title: 'Send the Final Invoice',
    step4Desc: 'Click complete and send a digital payment request covering all labor and materials.'
  },
  {
    id: 'contractors',
    name: 'Contractors',
    title: 'Contractor Management Software',
    heroTagline: 'Build Better Projects.',
    customIntro: 'General contractors juggle subcontractors, material deliveries, and nervous clients who want constant updates.',
    customSolution: 'ServTrax centralizes project communication, milestone tracking, and payment schedules.',
    feature1Title: 'Project Milestones',
    feature1Desc: 'Break a large kitchen remodel down into phases (Demo, Framing, Electrical, Finish).',
    feature2Title: 'Daily Log Photos',
    feature2Desc: 'Upload site photos daily to the customer portal so the client sees progress without visiting the site.',
    feature3Title: 'Draw Requests',
    feature3Desc: 'Trigger partial payment requests (draws) automatically when specific milestones are marked complete.',
    
    step1Title: 'Plan the Build',
    step1Desc: 'Set up the project phases and assign start dates for each subcontractor.',
    step2Title: 'Log Daily Progress',
    step2Desc: 'The foreman takes photos of the framed walls and marks the framing phase complete.',
    step3Title: 'Update the Client',
    step3Desc: 'The client logs into the portal, sees the new photos, and gets a timeline update.',
    step4Title: 'Request a Draw',
    step4Desc: 'A payment link for the 2nd draw is sent to the client and paid securely online.'
  },
  {
    id: 'equipment-rentals',
    name: 'Equipment Rentals',
    title: 'Equipment Rental Software',
    heroTagline: 'Manage Your Rental Fleet.',
    customIntro: 'Renting out skid steers, dumpsters, or bounce houses means tracking liability, proving equipment condition, and scheduling pickups.',
    customSolution: 'ServTrax tracks your inventory, protects your assets, and automates drop-offs.',
    feature1Title: 'Condition Proof',
    feature1Desc: 'Take timestamped photos of the skid steer before drop-off and after pick-up to settle damage disputes.',
    feature2Title: 'Rental Durations',
    feature2Desc: 'Schedule drop-off and pick-up jobs as connected events in the calendar.',
    feature3Title: 'Digital Waivers & Terms',
    feature3Desc: 'Have customers sign the liability waiver digitally before the equipment is dropped off.',
    
    step1Title: 'Reserve the Unit',
    step1Desc: 'Customer books a dumpster for 3 days. A drop-off and pick-up job are added to the calendar.',
    step2Title: 'Drop-off & Document',
    step2Desc: 'Driver drops the unit, snaps a photo of where it was placed, and collects a digital signature.',
    step3Title: 'Automated Reminders',
    step3Desc: 'Customer gets a text 24hrs before pick-up reminding them to clear the area.',
    step4Title: 'Pick-up & Final Bill',
    step4Desc: 'Driver picks up, checks for damage (with photos), and charges the card on file for any overages.'
  }
];

const template = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

industriesData.forEach((ind) => {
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
    `Control the Office.<br />Guide the Field.<br /><span\n              class="text-primary"\n              >${ind.heroTagline}</span\n            >`
  );
  
  // Create industry-specific problem section HTML
  const customIndustriesBlock = `
    <section class="section" id="industries">
      <div class="container container-md">
        <div class="section-header text-center animate-on-scroll">
          <h2>The Reality of ${ind.name}</h2>
          <p class="subheadline">
            ${ind.customIntro}
            <br/><br/>
            <strong>${ind.customSolution}</strong>
          </p>
        </div>
        <div class="grid grid-3">
          <div class="card problem-card animate-on-scroll delay-100">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </div>
            <h3>${ind.feature1Title}</h3>
            <p>${ind.feature1Desc}</p>
          </div>
          <div class="card problem-card animate-on-scroll delay-200">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
            </div>
            <h3>${ind.feature2Title}</h3>
            <p>${ind.feature2Desc}</p>
          </div>
          <div class="card problem-card animate-on-scroll delay-300">
            <div class="icon-wrap warning" style="color: var(--primary); background: var(--bg-light); border: 1px solid #bfdbfe;">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" class="lucide-icon text-primary" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            </div>
            <h3>${ind.feature3Title}</h3>
            <p>${ind.feature3Desc}</p>
          </div>
        </div>
      </div>
    </section>
  `;
  
  // Extract and replace the old #industries section
  const indStart = content.indexOf('<section class="section" id="industries">');
  const indEndStr = '</section>';
  const indEnd = content.indexOf(indEndStr, indStart) + indEndStr.length;
  
  if (indStart > -1 && indEnd > indStart) {
    content = content.substring(0, indStart) + customIndustriesBlock + content.substring(indEnd);
  }
  
  // Create industry-specific workflow HTML
  const customWorkflowBlock = `
    <section class="section bg-light" id="workflow">
      <div class="container">
        <div class="section-header text-center animate-on-scroll">
          <h2>The ${ind.name} Workflow</h2>
          <p class="subheadline">
            Built exactly for how your crews operate every day.
          </p>
        </div>
        <div class="grid grid-2">
          <div class="card large-card animate-on-scroll delay-100">
            <div class="large-card-header">
              <span class="step-num">1</span>
              <h3>${ind.step1Title}</h3>
            </div>
            <p>${ind.step1Desc}</p>
          </div>
          <div class="card large-card animate-on-scroll delay-200">
            <div class="large-card-header">
              <span class="step-num">2</span>
              <h3>${ind.step2Title}</h3>
            </div>
            <p>${ind.step2Desc}</p>
          </div>
          <div class="card large-card animate-on-scroll delay-300">
            <div class="large-card-header">
              <span class="step-num">3</span>
              <h3>${ind.step3Title}</h3>
            </div>
            <p>${ind.step3Desc}</p>
          </div>
          <div class="card large-card animate-on-scroll delay-400">
            <div class="large-card-header">
              <span class="step-num">4</span>
              <h3>${ind.step4Title}</h3>
            </div>
            <p>${ind.step4Desc}</p>
          </div>
        </div>
      </div>
    </section>
  `;

  const workStart = content.indexOf('<section class="section bg-light" id="workflow">');
  // Need to find the closing tag of the workflow section.
  const workEndStr = '</section>';
  const workEnd = content.indexOf(workEndStr, workStart) + workEndStr.length;
  
  if (workStart > -1 && workEnd > workStart) {
    content = content.substring(0, workStart) + customWorkflowBlock + content.substring(workEnd);
  }

  // Remove the old feature list and problem section
  const wfTypesStart = content.indexOf('<section class="section bg-light" id="workflow-types">');
  if (wfTypesStart > -1) {
    const wfTypesEndStr = '</section>';
    const wfTypesEnd = content.indexOf(wfTypesEndStr, wfTypesStart) + wfTypesEndStr.length;
    content = content.substring(0, wfTypesStart) + content.substring(wfTypesEnd);
  }

  const probStart = content.indexOf('<section class="section" id="problem">');
  if (probStart > -1) {
    const probEndStr = '</section>';
    const probEnd = content.indexOf(probEndStr, probStart) + probEndStr.length;
    content = content.substring(0, probStart) + content.substring(probEnd);
  }

  fs.writeFileSync(`servtrax-product-site/industry-${ind.id}.html`, content, 'utf8');
});

console.log('Finished generating custom industry pages');
