import React from 'react';
import './Project.css';

const Project = () => {
  return (
    <section className="dasktop-section-project w-[95%] 3xl:w-full max-w-[1740px] mx-auto" id="project">
          <div className="project-inner w-full mx-auto">
            <div className="section-main-title">
              <p className="title-project">PROJECT</p>
              <div className="section-deco-title">
                <p>STUDENT</p>
              </div>
            </div>
            <div className="section-text-box">
              <div className="sub-title">
                <p><i>This is a [team project + personal branding]</i><br />portfolio of graduates.</p>
              </div>
              <div className="sub-text">
                <p>교육과정 기간에 진행해서 만든<br />수료생들의 팀프로젝트 + 퍼스널 브랜딩 포트폴리오입니다</p>
              </div>
            </div>
          </div>
        </section>
  );
};

export default Project;
