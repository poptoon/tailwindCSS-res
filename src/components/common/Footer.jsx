import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <section className="dasktop-section-contact 3xl:w-full mx-auto" id="contact">
        <div className="contact-inner w-full mx-auto">
          <div className="section-main-title">
            <p className="title-contact">CONTACT</p>
            <div className="section-deco-title">
              <p>ME</p>
            </div>
          </div>
          <div className="section-text-box">
            <div className="sub-title">
              <p><i>“Do you want to get a job at a large,</i><br />solid company?”</p>
            </div>
            <div className="sub-text">
              <p>여러분의 잠재된 재능까지 끌어내어 최신트렌드에 맞는 포트폴리오로<br />웹전문가의 첫발을 딛을 수 있도록 J.young이 함께합니다.</p>
            </div>
          </div>
          <div className="contact-tel">
            <p>000 1234 5678</p>
          </div>
        </div>
      </section>
  );
};

export default Footer;
