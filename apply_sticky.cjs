const fs = require('fs');

const css = `
/* Sticky Scroll Walkthrough */
.sticky-scroll-container {
  display: flex;
  gap: 4rem;
  align-items: flex-start;
  max-width: 1000px;
  margin: 0 auto;
}

.sticky-scroll-content {
  flex: 1;
  padding-bottom: 20vh; /* Allow scrolling past the last element easily */
}

.scroll-step {
  padding: 3rem 0;
  opacity: 0.3;
  transition: opacity 0.4s ease;
  min-height: 50vh; /* each step is tall so we can scroll through */
}

.scroll-step.active {
  opacity: 1;
}

.scroll-step h3 {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
  color: var(--navy);
}

.scroll-step p {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--gray);
}

.sticky-image-container {
  flex: 1;
  position: sticky;
  top: 120px; /* offset from navbar */
  height: 400px;
}

.image-stack {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

.image-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.image-layer.active {
  opacity: 1;
  z-index: 2;
}

@media (max-width: 768px) {
  .sticky-scroll-container {
    flex-direction: column;
    gap: 2rem;
  }
  .sticky-image-container {
    position: relative;
    top: 0;
    width: 100%;
    margin-bottom: 2rem;
    order: -1; /* image on top on mobile */
  }
  .scroll-step {
    min-height: auto;
    padding: 1.5rem 0;
    opacity: 1; /* all visible on mobile */
  }
}
`;

fs.appendFileSync('servtrax-product-site/styles.css', css, 'utf8');

let html = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

const regex = /<div class="grid grid-2">[\s\S]*?<div class="card large-card">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;

let replacement = `
        <div class="sticky-scroll-container">
          <div class="sticky-scroll-content">
            <div class="scroll-step" data-step="0">
              <div class="step-num">1</div>
              <h3>Track</h3>
              <p>Organize jobs, customers, routes, and schedules while keeping track of equipment, delays, expenses, and payments in one simple view.</p>
            </div>
            <div class="scroll-step" data-step="1">
              <div class="step-num">2</div>
              <h3>Verify</h3>
              <p>Capture proof photos, job notes, and timestamps. Keep customers informed through secure, temporary proof links and powerful customer portals.</p>
            </div>
            <div class="scroll-step" data-step="2">
              <div class="step-num">3</div>
              <h3>Communicate</h3>
              <p>Send clean customer updates, service messages, and automatic notifications. Reduce texting chaos and maintain a professional image.</p>
            </div>
            <div class="scroll-step" data-step="3">
              <div class="step-num">4</div>
              <h3>Get Paid</h3>
              <p>Send secure payment links, log expenses, and track exactly what you're owed. Plus, use the AI Dispatcher to automatically send batch payment reminders.</p>
              <p style="font-size: 0.75rem; color: var(--gray); margin-top: 0.5rem; font-weight: normal; line-height: 1.2;">
                *Payment collection powered by Stripe. Standard processing fees apply.
              </p>
            </div>
          </div>
          <div class="sticky-image-container">
            <div class="image-stack">
              <div class="image-layer active" id="img-0" style="background:#eff6ff; display: flex; flex-direction: column; align-items:center; justify-content:center; border: 1px solid #bfdbfe;">
                 <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M16 14h.01"></path><path d="M8 18h.01"></path><path d="M12 18h.01"></path><path d="M16 18h.01"></path></svg>
                 <div style="color:#1d4ed8; font-weight: 800; font-size: 1.25rem;">Smart Scheduling</div>
              </div>
              <div class="image-layer" id="img-1" style="background:#ecfdf5; display: flex; flex-direction: column; align-items:center; justify-content:center; border: 1px solid #a7f3d0;">
                 <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem;"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg>
                 <div style="color:#047857; font-weight: 800; font-size: 1.25rem;">Photo Proof</div>
              </div>
              <div class="image-layer" id="img-2" style="background:#fef3c7; display: flex; flex-direction: column; align-items:center; justify-content:center; border: 1px solid #fde68a;">
                 <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem;"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                 <div style="color:#b45309; font-weight: 800; font-size: 1.25rem;">Template Messages</div>
              </div>
              <div class="image-layer" id="img-3" style="background:#f3e8ff; display: flex; flex-direction: column; align-items:center; justify-content:center; border: 1px solid #e9d5ff;">
                 <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="#a855f7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem;"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                 <div style="color:#7e22ce; font-weight: 800; font-size: 1.25rem;">Mobile Payments</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;

html = html.replace(regex, replacement);

const scriptAdd = `
<script>
  document.addEventListener('DOMContentLoaded', function() {
    const steps = document.querySelectorAll('.scroll-step');
    const images = document.querySelectorAll('.image-layer');
    
    if (steps.length > 0 && images.length > 0) {
      let isMobile = window.innerWidth <= 768;
      
      window.addEventListener('resize', () => {
        isMobile = window.innerWidth <= 768;
      });

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !isMobile) {
            steps.forEach(s => s.classList.remove('active'));
            entry.target.classList.add('active');
            
            const stepId = entry.target.getAttribute('data-step');
            images.forEach(img => img.classList.remove('active'));
            const targetImg = document.getElementById('img-' + stepId);
            if(targetImg) targetImg.classList.add('active');
          }
        });
      }, {
        rootMargin: '-30% 0px -50% 0px' 
      });

      steps.forEach(step => observer.observe(step));
    }
  });
</script>
</body>
`;

html = html.replace('</body>', scriptAdd);

fs.writeFileSync('servtrax-product-site/index.html', html, 'utf8');
