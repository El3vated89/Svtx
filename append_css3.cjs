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
