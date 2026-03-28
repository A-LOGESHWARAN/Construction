import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="about-hero blueprint-dots">
      <div className="about-hero-content">
        <div className="about-hero-text">
          <motion.span 
            className="badge"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Premier Engineering
          </motion.span>
          <motion.h1 
            className="about-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            viewport={{ once: true }}
          >
            PRECISION <br/>IN <span className="collective">SUSPENSION</span>
          </motion.h1>
          <motion.p 
            className="about-desc"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Explore our portfolio of high-performance architectural engineering. 
            Each structure is a testament to the balance between industrial strength 
            and visual lightness.
          </motion.p>
          
          <div className="stats">
            <div className="stat-item">
              <span className="stat-num">25+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">400T</span>
              <span className="stat-label">Max Load Capacity</span>
            </div>
          </div>
        </div>
        
        <div className="about-hero-visual">
          <div className="hero-img-box">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
              alt="High-performance architecture" 
            />
            <div className="img-overlay"></div>
          </div>
          <motion.div 
            className="protocol-badge"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="protocol-title">Structural Detail</h4>
            <p className="protocol-text">"Type 01. Tensile integrity maintained via quad-cantilever suspension. Engineered for absolute stability."</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
