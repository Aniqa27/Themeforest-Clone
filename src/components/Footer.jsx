import React from 'react';
import './Footer.css';

const Footer = ({ isDark }) => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={`footer ${isDark ? 'dark-footer' : ''}`}>
      <div className="footer-container">
        
        {/* Top Section - Logo + Buttons */}
        <div className="footer-top">
          <div className="footer-logo">
            <svg 
              height="30" 
              viewBox="0 0 200 30" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              style={{ marginBottom: '15px' }}
            >
              <path 
                d="M20 5.5C16.5 4.3 12.5 5.8 10.5 8.3C8.5 10.8 8.8 14 10.5 16C12 17.8 14.5 18.5 16.5 17.5C19 16.5 21 13.5 20.5 10C20.4 9.5 20.8 9 21.3 9.2C21.8 9.4 22.3 9.8 22.3 10.3C22.8 13 22.5 16 21 18C19 20.5 16 21.5 13 20.5C10.5 19.5 8.5 17.5 7.5 15C6.5 11.5 8 8 11 6C13.5 4.5 16.5 4.5 19 5.8C19.5 6 19.8 6.3 19.9 6.6C19.8 7 19.4 7.3 19 7.2H18.5V6.5Z" 
                fill="#82B440"
              />
              <path 
                d="M12 21C12 21 13 22 16 22C18 22 19.5 21 19.5 21L18 5.5H18.8L20.5 20C20.5 20 20.5 22 18.5 23C16.5 24 13 23.5 11.5 22.5L12 21Z" 
                fill="#82B440"
              />
              <text 
                x="35" 
                y="22" 
                fill={isDark ? "#ffffff" : "#333333"} 
                fontFamily="Arial, sans-serif" 
                fontWeight="bold" 
                fontSize="26"
              >
                envato
              </text>
              <text 
                x="115" 
                y="22" 
                fill={isDark ? "#ffffff" : "#333333"} 
                fontFamily="Arial, sans-serif" 
                fontSize="26"
              >
                market
              </text>
            </svg>
            <p className="footer-tagline">
              Premium themes, templates & digital assets
            </p>
          </div>
          
          <div className="footer-actions">
            <button className="related-btn">RELATED</button>
            <button className="buy-btn-footer">BUY NOW</button>
          </div>
        </div>

        {/* Middle Section - 4 Columns */}
        <div className="footer-middle">
          {/* Column 1 - MARKETPLACE */}
          <div className="footer-column">
            <h3>MARKETPLACE</h3>
            <ul>
              <li><a href="#">Themes</a></li>
              <li><a href="#">Templates</a></li>
              <li><a href="#">Plugins</a></li>
              <li><a href="#">Graphics</a></li>
              <li><a href="#">Photos</a></li>
            </ul>
          </div>
          
          {/* Column 2 - COMMUNITY */}
          <div className="footer-column">
            <h3>COMMUNITY</h3>
            <ul>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Forums</a></li>
              <li><a href="#">Meetups</a></li>
              <li><a href="#">Affiliates</a></li>
              <li><a href="#">Creators</a></li>
            </ul>
          </div>
          
          {/* Column 3 - SUPPORT */}
          <div className="footer-column">
            <h3>SUPPORT</h3>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
          
          {/* Column 4 - COMPANY */}
          <div className="footer-column">
            <h3>COMPANY</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Privacy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section - Copyright & Social */}
        <div className="footer-bottom">
          {/* <div className="copyright">
            © {currentYear} Envato Market. All rights reserved.
          </div> */}
          
          {/* Optional: Add social icons if you want */}
          {/* <div className="social-links">...</div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;