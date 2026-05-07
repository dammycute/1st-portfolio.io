import React from 'react';
import { Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section container" style={{ textAlign: 'center' }}>
      <h2><Mail size={24} style={{ margin: '0 auto' }} /> Get In Touch</h2>
      <p>Interested in partnering on an AI-driven project?</p>
      <a href="mailto:hello@example.com" className="btn" style={{
        display: 'inline-block',
        padding: '1rem 2rem',
        background: 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))',
        color: '#000',
        fontWeight: 'bold',
        textDecoration: 'none',
        borderRadius: '4px',
        marginTop: '1rem'
      }}>
        Send Transmission
      </a>
    </section>
  );
};

export default Contact;
