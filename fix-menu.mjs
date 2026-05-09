import fs from 'fs';

let content = fs.readFileSync('servtrax-product-site/index.html', 'utf8');

const oldMobileMenu = `<div id="mobile-menu" class="mobile-menu hidden">
      <div class="mobile-nav-links">
        <div class="mobile-nav-block">
          <div style="font-weight: 600; font-size: 1.1rem; border-bottom: 2px solid #e2e8f0; margin-bottom: 0.5rem; padding-bottom: 0.5rem; color: var(--navy);">Industries</div>
          <a href="industry-landscaping.html" class="mobile-link" style="padding-left: 1rem;">Lawn Care & Landscaping</a>
          <a href="industry-plumbing.html" class="mobile-link" style="padding-left: 1rem;">Plumbing</a>
          <a href="industry-hvac.html" class="mobile-link" style="padding-left: 1rem;">HVAC</a>
          <a href="industry-cleaning.html" class="mobile-link" style="padding-left: 1rem;">Cleaning Services</a>
          <a href="industry-pest.html" class="mobile-link" style="padding-left: 1rem;">Pest Control</a>
          <a href="industry-pressure-washing.html" class="mobile-link" style="padding-left: 1rem;">Pressure Washing</a>
          <a href="industry-handyman.html" class="mobile-link" style="padding-left: 1rem;">Handyman Services</a>
          <a href="industry-contractors.html" class="mobile-link" style="padding-left: 1rem;">Contractors</a>
          <a href="industry-equipment-rentals.html" class="mobile-link" style="padding-left: 1rem;">Equipment Rentals</a>
        </div>
        <div style="font-weight: 600; font-size: 1.1rem; border-bottom: 2px solid #e2e8f0; margin-bottom: 0.5rem; padding-bottom: 0.5rem; color: var(--navy);">Product</div>
        <a href="#workflow" class="mobile-link">Workflow</a>
        <a href="#features" class="mobile-link">Features</a>
        <a href="#ai-dispatcher" class="mobile-link">AI Dispatcher</a>
        <a href="#pricing" class="mobile-link">Pricing</a>
        <a href="#compare" class="mobile-link">Compare Plans</a>
        <a href="#faq" class="mobile-link">FAQ</a>
        <a href="#login" class="mobile-link font-weight-bold">Log In</a>
        <a href="#cta-form" class="btn btn-primary btn-block mt-3">Start Free</a>
      </div>
    </div>`;

const newMobileMenu = `<div id="mobile-menu" class="mobile-menu hidden">
      <div class="mobile-nav-links">
        <button id="mobile-industries-btn" class="mobile-link" style="width: 100%; display: flex; justify-content: space-between; align-items: center; border: none; background: none; color: var(--navy); text-align: left; cursor: pointer;">
          <span style="font-weight: 600;">Industries</span>
          <svg style="transition: transform 0.2s;" id="mobile-industries-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <div id="mobile-industries-list" class="hidden" style="flex-direction: column; background: var(--bg-light); border-radius: 8px; padding: 0.5rem 0; margin-top: 0.25rem; gap: 0.25rem;">
          <a href="industry-landscaping.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(0,0,0,0.05);">Lawn Care & Landscaping</a>
          <a href="industry-plumbing.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(0,0,0,0.05);">Plumbing</a>
          <a href="industry-cleaning.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(0,0,0,0.05);">Cleaning Services</a>
          <a href="industry-hvac.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(0,0,0,0.05);">HVAC</a>
          <a href="industry-pest.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(0,0,0,0.05);">Pest Control</a>
          <a href="industry-pressure-washing.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(0,0,0,0.05);">Pressure Washing</a>
          <a href="industry-handyman.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(0,0,0,0.05);">Handyman Services</a>
          <a href="industry-contractors.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(0,0,0,0.05);">Contractors</a>
          <a href="industry-equipment-rentals.html" class="mobile-sublink" style="padding: 0.5rem 1.5rem; display: block; color: var(--navy); font-size: 0.95rem; text-decoration: none;">Equipment Rentals</a>
        </div>
        
        <a href="#workflow" class="mobile-link" style="font-weight: 600; text-decoration: none; color: var(--navy);">Workflow</a>
        <a href="#features" class="mobile-link" style="font-weight: 600; text-decoration: none; color: var(--navy);">Features</a>
        <a href="#ai-dispatcher" class="mobile-link" style="font-weight: 600; text-decoration: none; color: var(--navy);">AI Dispatcher</a>
        <a href="#pricing" class="mobile-link" style="font-weight: 600; text-decoration: none; color: var(--navy);">Pricing</a>
        <a href="#compare" class="mobile-link" style="font-weight: 600; text-decoration: none; color: var(--navy);">Compare Plans</a>
        <a href="#faq" class="mobile-link" style="font-weight: 600; text-decoration: none; color: var(--navy);">FAQ</a>
        <a href="#login" class="mobile-link" style="font-weight: 800; text-decoration: none; color: var(--primary);">Log In</a>
        <a href="#cta-form" class="btn btn-primary btn-block mt-3" style="text-align: center;">Start Free</a>
      </div>
    </div>`;

content = content.replace(oldMobileMenu, newMobileMenu);

const navDropdown = `<div class="nav-dropdown">`;
const newNavDropdown = `<div class="nav-dropdown" style="padding: 1rem 0; margin: -1rem 0;">`;
content = content.replace(navDropdown, newNavDropdown);

// The original desktop nav links font weight
const oldDesktopNav = `<nav class="desktop-nav">
          <div class="nav-dropdown" style="padding: 1rem 0; margin: -1rem 0;">
            <a href="#" class="nav-dropdown-toggle"
              >Industries
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline></svg
            ></a>
            <div class="nav-dropdown-menu">`;

const newDesktopNav = `<nav class="desktop-nav" style="align-items: center;">
          <div class="nav-dropdown" style="height: 100%; display: flex; align-items: center; padding: 1.5rem 0; margin: -1.5rem 0;">
            <a href="#" class="nav-dropdown-toggle" style="text-decoration: none; font-weight: 600;"
              >Industries
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline></svg
            ></a>
            <div class="nav-dropdown-menu" style="top: 100%; border-radius: 8px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.1); border: 1px solid #e2e8f0; padding: 0;">`;

const oldDesktopNavA = `          <a href="#workflow">Workflow</a>
          <a href="#features">Features</a>
          <a href="#ai-dispatcher">AI Dispatcher</a>
          <a href="#pricing">Pricing</a>
          <a href="#compare">Compare Plans</a>`;

const newDesktopNavA = `          <a href="#workflow" style="text-decoration: none; font-weight: 600;">Workflow</a>
          <a href="#features" style="text-decoration: none; font-weight: 600;">Features</a>
          <a href="#ai-dispatcher" style="text-decoration: none; font-weight: 600;">AI Dispatcher</a>
          <a href="#pricing" style="text-decoration: none; font-weight: 600;">Pricing</a>
          <a href="#compare" style="text-decoration: none; font-weight: 600;">Compare Plans</a>`;

content = content.replace(oldDesktopNav, newDesktopNav);
content = content.replace(oldDesktopNavA, newDesktopNavA);

// Style the dropdown-menu items
const oldDropdownItemsHtml = `<a href="industry-landscaping.html">Lawn Care & Landscaping</a>
              <a href="industry-plumbing.html">Plumbing</a>
              <a href="industry-cleaning.html">Cleaning Services</a>
              <a href="industry-hvac.html">HVAC</a>
              <a href="industry-pest.html">Pest Control</a>
              <a href="industry-pressure-washing.html">Pressure Washing</a>
              <a href="industry-handyman.html">Handyman Services</a>
              <a href="industry-contractors.html">Contractors</a>
              <a href="industry-equipment-rentals.html">Equipment Rentals</a>`;
              
const newDropdownItemsHtml = Object.values(oldDropdownItemsHtml.split('\n')).map(line => {
    return line.replace('<a ', '<a style="padding: 0.75rem 1.5rem; text-decoration: none; display: flex; align-items: center; border-bottom: 1px solid #f1f5f9; color: var(--navy); font-weight: 500;" onmouseover="this.style.background=\\\'var(--bg-light)\\\'\" onmouseout="this.style.background=\\\'none\\\'\" ')
}).join('\n');

content = content.replace(oldDropdownItemsHtml, newDropdownItemsHtml.replace(/\\'/g, "'"));

fs.writeFileSync('servtrax-product-site/index.html', content);

// Add mobile JS logic to script.js
let js = fs.readFileSync('servtrax-product-site/script.js', 'utf8');

const jsAppend = `
  const indBtn = document.getElementById('mobile-industries-btn');
  const indList = document.getElementById('mobile-industries-list');
  const indIcon = document.getElementById('mobile-industries-icon');
  
  if (indBtn && indList) {
    indBtn.addEventListener('click', () => {
      indList.classList.toggle('hidden');
      if (!indList.classList.contains('hidden')) {
        indList.style.display = 'flex';
        indIcon.style.transform = 'rotate(180deg)';
      } else {
        indList.style.display = 'none';
        indIcon.style.transform = 'rotate(0deg)';
      }
    });
  }
`;
if (!js.includes('mobile-industries-btn')) {
    js += jsAppend;
    fs.writeFileSync('servtrax-product-site/script.js', js, 'utf8');
}

console.log("Fix applied.");
