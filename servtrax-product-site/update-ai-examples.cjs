const fs = require('fs');

const industryExamples = {
  'industry-landscaping.html': [
    '"Move Monday’s lawn route to Thursday due to rain."',
    '"Find lawns missing after-service proof photos today."',
    '"Draft a weather delay message for the afternoon route."',
    '"Show me all customers skipped this week."',
    '"Create a fall cleanup recurring job for Sarah."'
  ],
  'industry-plumbing.html': [
    '"Create an emergency leak repair work order for tomorrow morning."',
    '"Draft a follow-up message about the water heater parts delay."',
    '"Find unpaid repiping jobs from last month."',
    '"Show jobs missing under-sink completion photos."',
    '"Move the 2 PM fixture install to Friday morning."'
  ],
  'industry-cleaning.html': [
    '"Assign Sarah to the deep clean at 123 Main St."',
    '"Draft a reminder for tomorrow’s recurring office clean."',
    '"Find move-out cleaning jobs missing checklist proof."',
    '"Move the entire Thursday cleaning route to Wednesday."',
    '"Create a post-construction deep clean job for Friday."'
  ],
  'industry-hvac.html': [
    '"Show emergency AC repair appointments assigned for today."',
    '"Create a fall furnace maintenance follow-up for the Smith unit."',
    '"Draft a seasonal maintenance reminder for all residential clients."',
    '"Find customers who skipped their AC tune-up this spring."',
    '"Show commercial jobs missing coil cleaning photos."'
  ],
  'industry-pest.html': [
    '"Show the residential termite inspection route for today."',
    '"Find customers due for quarterly exterior treatments this week."',
    '"Draft a prep reminder for tomorrow\'s bed bug treatment."',
    '"Move this customer to the next available Tuesday route."',
    '"Show jobs missing bait station service notes."'
  ],
  'industry-pressure-washing.html': [
    '"Create a driveway and sidewalk wash quote for the new lead."',
    '"Draft a completion message with the before-and-after proof link."',
    '"Find commercial fleet washing jobs that are unpaid."',
    '"Show jobs missing the pre-wash damage inspection photos."',
    '"Draft a 6-month soft wash review request for this customer."'
  ],
  'industry-handyman.html': [
    '"Create a drywall and paint punch list job for the Smith property."',
    '"Draft a parts delay message for the ceiling fan repair."',
    '"Find unpaid fence repair jobs waiting on final walkthrough."',
    '"Show jobs missing completion photos of the replaced fixtures."',
    '"Create a recurring maintenance checklist for the rental unit."'
  ],
  'industry-contractors.html': [
    '"Summarize this week’s framing progress updates for the owner."',
    '"Draft a progress update highlighting the completed foundation pour."',
    '"Show open kitchen remodel jobs assigned to the tile crew."',
    '"Find punch list items missing final resolution photos."',
    '"Create a site prep checklist job for Monday morning."'
  ],
  'industry-equipment-rentals.html': [
    '"Create an excavator pickup job for site 4 on Friday at 3 PM."',
    '"Find all skid steers due for return inspection today."',
    '"Draft a return deadline reminder for tomorrow\'s heavy equipment rentals."',
    '"Show me rental drop-offs missing existing damage condition photos."',
    '"Move the scissor lift delivery route to Monday morning."'
  ]
};

Object.keys(industryExamples).forEach(file => {
  const filePath = "servtrax-product-site/" + file;
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');
  
  const examples = industryExamples[file];
  
  let i = 0;
  content = content.replace(/<i>"([^"]+)"<\/i>/g, (match, text) => {
    if (i < examples.length) {
      const rep = `<i>${examples[i]}</i>`;
      i++;
      return rep;
    }
    return match;
  });
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Updated ' + file);
});
