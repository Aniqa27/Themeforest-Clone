import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div className="hero-section">
      
      {/* --- Background Floating Dots (Decoration) --- */}
      <img src="/dot.png" alt="dot" className="bg-dot dot-1" />
      <img src="/dot.png" alt="dot" className="bg-dot dot-2" />
      <img src="/dot.png" alt="dot" className="bg-dot dot-3" />
      <img src="/dot.png" alt="dot" className="bg-dot dot-4" />
      <img src="/dot.png" alt="dot" className="bg-dot dot-5" />
      <img src="/dot.png" alt="dot" className="bg-dot dot-6" />

      {/* --- Clouds & Bird --- */}
      
      {/* Green Cloud (Right) */}
      <img src="/sky2.png" alt="Cloud Right" className="floating-cloud cloud-2" data-aos="fade-left" data-aos-delay="200" />
      
      {/* Pink Cloud (Left) */}
      <img src="/sky 1.png" alt="Cloud Left" className="floating-cloud cloud-1" data-aos="fade-right" data-aos-delay="100" />
      
      
      {/* Bird (Top Right) */}
      <img src="/bird.png" alt="Bird" className="floating-bird" data-aos="fade-down" data-aos-delay="300" />

      {/* --- Main Content --- */}
      <div className="hero-content" data-aos="fade-up" data-aos-delay="400">
        <h1 className="hero-title">
          Marée 
          {/* Ye Title wala pink leaf hai */}
          <img src="/mini leave.png" alt="leaf" className="title-leaf-img" />
        </h1>
        
        <p className="hero-text" data-aos="fade-up" data-aos-delay="500">
          Welcome to Marée, a brand new illustration & <br />
          design portfolio just waiting for your work to <br />
          start populating its templates!
        </p>

        <button className="purchase-btn" data-aos="zoom-in" data-aos-delay="600">PURCHASE</button>
      </div>

      {/* --- Bottom Scenes --- */}
      <div className="illustration-container">
        
        {/* Left Scene: Cycle Couple */}
        <div className="left-scene" data-aos="fade-right" data-aos-delay="700">
          <img src="/cycle1.png" alt="Couple" className="bike-img" />
        </div>

        {/* Right Scene: Tree + Leaves */}
        <div className="right-scene" data-aos="fade-left" data-aos-delay="800">
          {/* Floating Small Green Leaf */}
          <img src="/smallgreen leave.png" alt="leaf" className="right-float-leaf" />
          
          {/* Brown Leaf at Bottom */}
          <img src="/brown leave.png" alt="brown leaf" className="right-brown-leaf" />
          
          {/* Main Big Tree (Green) */}
          <img src="/tree.png" alt="Big Tree" className="big-tree-img" />
        </div>

      </div>

      {/* --- Side Widget --- */}
      <div className="sticky-widget" data-aos="fade-left" data-aos-delay="1000">
        <div className="widget-item red">
          <span>⚙️</span> RELATED
        </div>
        <div className="widget-item white">
          <span>🛒</span> BUY NOW
        </div>
      </div>
    </div>
  );
};

export default Hero;