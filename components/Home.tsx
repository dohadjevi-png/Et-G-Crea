
import React from 'react';
import Hero from './Hero';
import Heritage from './Heritage';
import Univers from './Univers';
import Atelier from './Atelier';
import Contact from './Contact';

const Home: React.FC = () => {
  return (
    <main>
      <Hero id="hero" />
      <Heritage id="heritage" />
      <Univers id="univers" />
      <Atelier id="atelier" />
      <Contact id="contact" />
    </main>
  );
};

export default Home;
