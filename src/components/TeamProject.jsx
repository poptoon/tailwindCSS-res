import React from 'react';
import './TeamProject.css';

const TeamProject = () => {
  return (
    <section className="dasktop-section-teamproject" id="teamproject">
          <div className="inner w-[95%] max-w-[1440px] mx-auto">
            <div className="teamproject-img">
              <div className="teamproject-img-girl">
                <img src="public/images/teamproject-img-girl.png" alt="Team Project Girl" />
              </div>
              <div className="team-img-sun">
                <img src="public/images/team-img-sun.png" alt="Team Project Sun" />
              </div>
            </div>
    
            <div className="teamproject-box">
              {/* Title Box */}
              <div className="small-title-box">
                <div className="small-main-title">
                  <p>Team Project</p>
                </div>
                <div className="small-sub-box">
                  <div className="small-sub-title">
                    <p>K-brand renewal project in progress</p>
                  </div>
                  <div className="smaill-sub-text">
                    <p>This is a UI/UX renewal project that identifies analyzes<br />user issues and redesigns the UI/UX.</p>
                  </div>
                </div>
              </div>
    
              {/* Project 1 */}
              <div className="teamproject-list">
                <div className="left-box">
                  <div className="num-title">
                    <p>01</p>
                  </div>
                  <div className="text-box">
                    <div className="title-box">
                      <div className="project-name">
                        <p>SM Entertainment</p>
                      </div>
                      <div className="big-caption">
                        <p>-Redisign Project</p>
                      </div>
                    </div>
                    <div className="desc">
                      <div className="en-text">
                        <p>This is a UI/UX renewal project that identifies analyzes user issues and redesigns the UI/UX.</p>
                      </div>
                      <div className="kr-text">
                        <p>사용자 문제를 분석 파악하여 사용자 문제 해결 방안을 제시한 UI/UX를 재설계한 UI/UX 리뉴얼 프로젝트입니다.</p>
                      </div>
                    </div>
                    <div className="caption">
                      <p>Team Project</p>
                    </div>
                  </div>
                </div>
                <div className="teamproject-img-list">
                  <div className="teamproject-img-inner">
                    <img src="public/images/teamproject-img-1.png" alt="Project 1" />
                  </div>
                </div>
              </div>
    
              {/* Project 2 */}
              <div className="teamproject-list">
                <div className="left-box">
                  <div className="num-title">
                    <p>02</p>
                  </div>
                  <div className="text-box">
                    <div className="title-box">
                      <div className="project-name">
                        <p>SM Entertainment</p>
                      </div>
                      <div className="big-caption">
                        <p>-Redisign Project</p>
                      </div>
                    </div>
                    <div className="desc">
                      <div className="en-text">
                        <p>This is a UI/UX renewal project that identifies analyzes user issues and redesigns the UI/UX.</p>
                      </div>
                      <div className="kr-text">
                        <p>사용자 문제를 분석 파악하여 사용자 문제 해결 방안을 제시한 UI/UX를 재설계한 UI/UX 리뉴얼 프로젝트입니다.</p>
                      </div>
                    </div>
                    <div className="caption">
                      <p>Team Project</p>
                    </div>
                  </div>
                </div>
                <div className="teamproject-img-list">
                  <div className="teamproject-img-inner">
                    <img src="public/images/teamproject-img-2.png" alt="Project 2" />
                  </div>
                </div>
              </div>
    
              {/* Project 3 */}
              <div className="teamproject-list">
                <div className="left-box">
                  <div className="num-title">
                    <p>03</p>
                  </div>
                  <div className="text-box">
                    <div className="title-box">
                      <div className="project-name">
                        <p>SM Entertainment</p>
                      </div>
                      <div className="big-caption">
                        <p>-Redisign Project</p>
                      </div>
                    </div>
                    <div className="desc">
                      <div className="en-text">
                        <p>This is a UI/UX renewal project that identifies analyzes user issues and redesigns the UI/UX.</p>
                      </div>
                      <div className="kr-text">
                        <p>사용자 문제를 분석 파악하여 사용자 문제 해결 방안을 제시한 UI/UX를 재설계한 UI/UX 리뉴얼 프로젝트입니다.</p>
                      </div>
                    </div>
                    <div className="caption">
                      <p>Team Project</p>
                    </div>
                  </div>
                </div>
                <div className="teamproject-img-list">
                  <div className="teamproject-img-inner">
                    <img src="public/images/teamproject-img-3.png" alt="Project 3" />
                  </div>
                </div>
              </div>
    
            </div>
          </div>
        </section>
  );
};

export default TeamProject;
