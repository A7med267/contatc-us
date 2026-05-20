import React from 'react';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';
import MapSection from './components/MapSection';
import './App.css';

function App() {
  return (
    <div className="container">
      <header className="page-header text-center">
        <h1>Get in Touch</h1>
        <p>Have questions? We'd love to hear from you.</p>
      </header>
      
      <main className="contact-layout">
        <div className="contact-left">
          <ContactInfo />
        </div>
        
        <div className="contact-right">
          <ContactForm />
        </div>

        <div className="map-wrapper">
          <MapSection />
        </div>
      </main>
    </div>
  );
}

export default App;
