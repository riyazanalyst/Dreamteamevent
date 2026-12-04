import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CallbackStrip from './components/CallbackStrip';
import AboutUsPage from './components/AboutUsPage';
import Services from './components/Services';
import OurWork from './components/OurWork';
import Gallery from './components/Gallery';
import ContactPage from './components/ContactPage';
import WhyChooseUs from './components/WhyChooseUs';
import KeyServices from './components/KeyServices';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Excellence from './components/Excellence';
import Blogs from './components/Blogs';
import Footer from './components/Footer';
import ContactPopup from './components/ContactPopup';
import EventHighlights from './components/EventHighlights';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    // Scroll Reveal Animation logic
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    const observeElements = () => {
      document.querySelectorAll('.reveal:not(.active)').forEach(el => {
        observer.observe(el);
      });
    };
    
    observeElements();
    
    const mutationObserver = new MutationObserver(observeElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [currentView]); // Re-run observer when view switches

  return (
    <>
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      {currentView === 'home' ? (
        <>
          <Hero />
          <CallbackStrip />
          {/* Note: About Us is now a separate page */}
          <Services />
          {/* Note: Our Work is now a separate page */}
          <Gallery />
          {/* Note: Contact is now a separate page */}
          <WhyChooseUs />
          <KeyServices />
          <Testimonials />
          <FAQ />
          <Excellence />
          <Blogs />
        </>
      ) : currentView === 'highlights' ? (
        <EventHighlights />
      ) : currentView === 'about' ? (
        <AboutUsPage />
      ) : currentView === 'work' ? (
        <OurWork />
      ) : (
        <ContactPage />
      )}
      <Footer />
      <ContactPopup />
    </>
  );
}

export default App;
