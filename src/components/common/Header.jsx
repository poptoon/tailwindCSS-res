import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="dasktop-header w-[95%] 3xl:w-full max-w-[1740px] mx-auto">
          <div className="inner w-full mx-auto">
            {/* logo */}
            <div className="logo">
              <p>logo</p>
            </div>
    
            {/* gnb */}
            <nav className="gnb">
              <a href="#hero" className="gnb-item">홈</a>
              <a href="#about" className="gnb-item">소개</a>
              <a href="#skill" className="gnb-item">스킬</a>
              <a href="#project" className="gnb-item">프로젝트</a>
              <a href="#uiux" className="gnb-item">UIUX</a>
              <a href="#contact" className="gnb-item">연락처</a>
            </nav>
    
            {/* mobile menu btn */}
            <div className="mobile-menu">
              <img src="public/images/menu-open.svg" alt="Open Menu" />
            </div>
          </div>
        </header>
  );
};

export default Header;
