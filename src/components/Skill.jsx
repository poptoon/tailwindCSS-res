import React from 'react';
import './Skill.css';

const Skill = () => {
  return (
    <section className="dasktop-section-skill w-[95%] 3xl:w-full max-w-[1740px] mx-auto" id="skill">
          <div className="inner w-full mx-auto">
            <div className="skill-inner w-full mx-auto">
              <div className="skill-icon1"><img src="public/images/skill-icon1.svg" alt="Skill Icon 1" /></div>
              <div className="skill-icon2"><img src="public/images/skill-icon2.svg" alt="Skill Icon 2" /></div>
              <div className="skill-icon3"><img src="public/images/skill-icon3.svg" alt="Skill Icon 3" /></div>
              <div className="skill-icon4"><img src="public/images/skill-icon4.svg" alt="Skill Icon 4" /></div>
              <div className="skill-icon5"><img src="public/images/skill-icon5.svg" alt="Skill Icon 5" /></div>
    
              <div className="skill-text-1">
                <p>UI/UX</p>
              </div>
              <div className="skill-text-2">
                <p>HTML/CSS</p>
              </div>
              <div className="skill-text-3">
                <p>JAVASCRIPT</p>
              </div>
              <div className="skill-text-4">
                <p>REACT</p>
              </div>
              <div className="skill-text-5">
                <p>PORTFOLIO</p>
              </div>
              <div className="skill-text-6">
                <p>GEMERATIVE AI</p>
              </div>
              <div className="skill-text-7">
                <p>VIBE CODING</p>
              </div>
            </div>
          </div>
        </section>
  );
};

export default Skill;
