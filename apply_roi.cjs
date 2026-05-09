const fs = require('fs');

let content = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

const roiCode = `
    <!-- ROI Calculator -->
    <section class="section pt-5 pb-5" style="background: white; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0;" id="roi-calculator">
      <div class="container container-sm text-center">
        <div class="section-header mx-auto" style="margin-bottom: 2rem;">
          <h2>How Much Time Will You Save?</h2>
          <p class="subheadline">Stop wasting hours on manual dispatching, field coordination, and billing. See your actual ROI.</p>
        </div>
        
        <div style="background: var(--bg-light); border: 1px solid #e2e8f0; border-radius: 12px; padding: 2.5rem 2rem; box-shadow: 0 10px 25px rgba(0,0,0,0.05); text-align: left; max-width: 600px; margin: 0 auto;">
          <label style="font-weight: 700; color: var(--navy); display: block; margin-bottom: 0.5rem; font-size: 1.1rem;">How many jobs do you run per week?</label>
          <div style="display: flex; align-items: center; gap: 1.5rem; margin-bottom: 2rem;">
            <input type="range" id="roi-jobs-slider" min="5" max="150" value="20" style="flex: 1; cursor: pointer; height: 8px; border-radius: 4px; accent-color: var(--primary);">
            <div style="background: white; border: 1px solid #cbd5e1; border-radius: 8px; padding: 0.5rem 1rem; font-weight: 800; color: var(--primary); font-size: 1.25rem; min-width: 70px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.05);" id="roi-jobs-display">20</div>
          </div>
          
          <div style="background: white; border-radius: 8px; padding: 1.5rem; border: 1px solid rgba(37,99,235,0.2); box-shadow: 0 4px 6px rgba(37,99,235,0.05);">
            <div style="font-size: 0.85rem; color: var(--gray); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.5rem;">Estimated Freedom</div>
            <div style="font-size: 1.25rem; font-weight: 700; color: var(--navy); line-height: 1.4;">
              ServTrax will save you approximately <span id="roi-hours-saved" style="color: var(--primary); font-size: 2rem; display: inline-block; vertical-align: middle; margin: 0 4px;">8</span><span style="color: var(--primary); font-weight: 800;"> hours a week</span> in dispatching, checking on techs, and billing.
            </div>
          </div>
          
          <div class="mt-4 text-center">
            <a href="#pricing" class="btn btn-primary btn-block" style="font-size: 1.1rem; padding: 0.75rem 2rem;">Get That Time Back</a>
          </div>
        </div>
      </div>
    </section>
`;

const pricingRegex = /(<section class="section bg-light" id="pricing">)/;
content = content.replace(pricingRegex, roiCode + '\n    $1');

const roiScript = `
<script>
  document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('roi-jobs-slider');
    const display = document.getElementById('roi-jobs-display');
    const hoursSaved = document.getElementById('roi-hours-saved');
    
    if (slider && display && hoursSaved) {
      slider.addEventListener('input', function(e) {
        const jobs = e.target.value;
        display.innerText = jobs;
        
        // Rough formula: ~24 mins (0.4 hours) saved per job
        const hours = Math.round(jobs * 0.4);
        hoursSaved.innerText = hours;
      });
    }
  });
</script>
</body>
`;
content = content.replace('</body>', roiScript);

fs.writeFileSync('servtrax-product-site/index.html', content, 'utf8');
