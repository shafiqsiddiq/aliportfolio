import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Proof from './components/Proof';
import Profile from './components/Profile';
import SelectedWork from './components/SelectedWork';
import Expertise from './components/Expertise';
import Writing from './components/Writing';
import Career from './components/Career';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="portfolio-app">
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Proof />
        <Profile />
        <SelectedWork />
        <Expertise />
        <Writing />
        <Career />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
