import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="dasktop-section-about w-[95%] 3xl:w-full max-w-[1740px] mx-auto" id="about">
          <div className="about-inner w-full mx-auto">
            <div className="section-main-title">
              <p className="title-me">ME</p>
              <div className="section-deco-title">
                <p>ABOUT</p>
              </div>
              <div className="paper-airplane">
                <img src="public/images/paper-airplane 1.svg" alt="Paper airplane" />
              </div>
            </div>
    
            <div className="abuot-main-text">
              <div className="section-text-box">
                <div className="sub-title">
                  <p><i>“UI/UX, FrontEnd [Practical + Lecture]”</i><br />25years of experience!</p>
                </div>
                <div className="sub-text">
                  <p>“UI/UX, 프론트엔드[실무 + 강의]25년차! 최신 트렌드를 분석하여,<br />실무에서 인정받는 인재 양성을 목표로 열정을 다하는 강사 J.young입니다”</p>
                </div>
              </div>
    
              <div className="about-buttom-box">
                <div className="edu-title">
                  <p>Educational Goals</p>
                </div>
                <div className="edu-text">
                  <div className="edu-list">
                    <div className="check-icon"><img src="public/images/check-icon.svg" alt="Check icon" /></div>
                    <div className="edu-list-text">
                      <p>최신트렌드를 분석하여 내것화 시킬수 있는 UI디자이너</p>
                    </div>
                  </div>
                  <div className="edu-list">
                    <div className="check-icon"><img src="public/images/check-icon.svg" alt="Check icon" /></div>
                    <div className="edu-list-text">
                      <p>사용자의 니즈와 문제를 도출하여 솔루션을 제시하는 UX디자이너</p>
                    </div>
                  </div>
                  <div className="edu-list">
                    <div className="check-icon"><img src="public/images/check-icon.svg" alt="Check icon" /></div>
                    <div className="edu-list-text">
                      <p>html/css/js/react를 통한 최신 트렌드에 적합한 웹사이트를 구현하는 개발자</p>
                    </div>
                  </div>
                  <div className="edu-list">
                    <div className="check-icon"><img src="public/images/check-icon.svg" alt="Check icon" /></div>
                    <div className="edu-list-text">
                      <p>면접관의 눈길을 사로잡는 포폴제작으로 합격하는 디자이너</p>
                    </div>
                  </div>
                  <div className="edu-list">
                    <div className="check-icon"><img src="public/images/check-icon.svg" alt="Check icon" /></div>
                    <div className="edu-list-text">
                      <p>생성형AI로 업무 생산성과 효율을 극대화하는 인재</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
};

export default About;
