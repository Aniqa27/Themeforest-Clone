import React from 'react';

const Header = () => {
  return (
    <div className="envato-header">
      
      <div className="logo-container">
        <a href="#" style={{ textDecoration: 'none' }}>
          
          {/* SVG Start: Clean Text Version */}
          <svg 
            height="22" 
            viewBox="0 0 170 22" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: 'block' }}
          >
            {/* 1. Green Leaf Icon */}
            <path 
              d="M16 4.5C13.5 3.8 10.5 4.8 9.2 6.8C7.8 8.8 8 11.5 9.3 13.5C10.5 15.3 12.5 16 14.5 15.5C17 14.5 18.5 11.5 18 8.5C17.9 8.1 18.2 7.8 18.6 7.9C19 8 19.4 8.3 19.4 8.7C19.8 10.9 19.5 13.4 18.2 15.3C16.5 17.6 13.5 18.6 10.8 17.7C8.4 16.9 6.7 14.8 6.1 12.5C5.4 9.3 6.8 6 9.6 4.3C11.7 3 14.3 3 16.5 4.1C16.8 4.2 17 4.4 17.1 4.6C17 4.9 16.7 5.2 16.3 5H16V4.5Z" 
              fill="#82B440"
            />
            <path 
              d="M11 18C11 18 11.8 19 14.2 19C16 19 17 18 17 18L15.6 4.5H16.2L17.5 17.6C17.5 17.6 17.5 19.2 15.8 20C14.1 20.8 11.5 20.3 10.2 19.4L11 18Z" 
              fill="#82B440"
            />

            {/* 2. Text: "envato" (Bold) */}
            <text 
              x="26" 
              y="17" 
              fill="#ffffff" 
              fontFamily="Arial, sans-serif" 
              fontWeight="bold" 
              fontSize="21"
            >
              envato
            </text>

            {/* 3. Text: "market" (Normal) */}
            <text 
              x="96" 
              y="17" 
              fill="#ffffff" 
              fontFamily="Arial, sans-serif" 
              fontSize="21"
            >
              market
            </text>
          </svg>
          {/* SVG End */}

        </a>
      </div>

      <div className="btn-container">
        <button className="buy-btn">Buy now</button>
      </div>
      
    </div>
  );
};

export default Header;