import React from 'react'

function Footer() {
  return (
    <div>
       <footer class="footer">

    <div class="footer__social">
      <p class="footer__social-label">Follow Disney on:</p>
      <a href="#" class="footer__social-icon" aria-label="Facebook">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
        </svg>
      </a>
    </div>

    <div class="footer__logo">
      <img
        src="https://static-mh.content.disney.io/matterhorn/assets/goc/disney_logo_dark@2x-45d70f7dd57b.png"
        alt="Disney"
      />
    </div>

    <nav class="footer__links">
      <a href="#">Help</a>
      <a href="#">Register</a>
      <a href="#">Sitemap</a>
      <a href="#">Terms of Use</a>
      <a href="#">Privacy Policy</a>
      <a href="#">Cookie Policy</a>
      <a href="#">Manage Your Cookie Settings</a>
      <a href="#">About Us</a>
      <a href="#">AI Opt Out</a>
      <a href="#">The Walt Disney Company</a>
    </nav>

    <p class="footer__copy">© Disney and its related entities. All Rights Reserved.</p>

  </footer>
    </div>
  )
}

export default Footer
