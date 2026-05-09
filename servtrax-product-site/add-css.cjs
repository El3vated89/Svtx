const fs = require('fs');

const cssToAdd = `

/* SIDE SCROLLING UTILITIES */
.side-scroll-container {
  display: flex !important;
  flex-wrap: nowrap !important;
  overflow-x: auto;
  overflow-y: hidden;
  gap: 1.5rem !important;
  padding-bottom: 2rem !important; /* space for scrollbar */
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  /* hide scrollbar for better appearance but still scrollable */
  scrollbar-width: thin;
  scrollbar-color: var(--gray-light) transparent;
}
.side-scroll-container::-webkit-scrollbar {
  height: 8px;
}
.side-scroll-container::-webkit-scrollbar-track {
  background: transparent;
}
.side-scroll-container::-webkit-scrollbar-thumb {
  background-color: var(--gray-light);
  border-radius: 20px;
}
.side-scroll-container > div {
  flex: 0 0 calc(85vw - 2rem) !important;
  min-width: 280px;
  max-width: 400px;
  scroll-snap-align: center;
}
@media (min-width: 768px) {
  .side-scroll-container > div {
    flex: 0 0 320px !important;
    scroll-snap-align: start;
  }
}
.side-scroll-large > div {
  max-width: 380px !important;
}

`;

fs.appendFileSync('servtrax-product-site/styles.css', cssToAdd);
console.log("Added CSS");
