import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="dasktop-section-hero w-[95%] 3xl:w-full max-w-[1740px] mx-auto" id="hero">
          {/* hero-inner */}
          <div className="hero-inner w-full mx-auto">
            {/* hero-main-title */}
            <div className="hero-main-title">
              <h1>UI/UX<br />FRONTEND<br />INSTRUCTOR</h1>
            </div>
    
            {/* hero-sub-text */}
            <div className="hero-sub-text">
              <p>We train professionals by creating high-quality portfolios through practical training starting from the basics!</p>
            </div>
          </div>
    
          {/* hero-img */}
          <div className="hero-img">
            <img src="public/images/hero-img.png" alt="Hero illustration - instructor with laptop" />
          </div>
        </section>
  );
};

export default Hero;
