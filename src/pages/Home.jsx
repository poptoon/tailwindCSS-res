import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skill from '../components/Skill';
import Project from '../components/Project';
import TeamProject from '../components/TeamProject';
import UIUX from '../components/UIUX';

const Home = () => {
  return (
    <div className="wrap w-full max-w-[1920px] mx-auto overflow-hidden">
      <Hero />
      <About />
      <Skill />
      <Project />
      <TeamProject />
      <UIUX />
    </div>
  );
};

export default Home;
