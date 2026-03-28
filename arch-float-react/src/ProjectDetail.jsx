import React from 'react';
import { motion } from 'framer-motion';

const ProjectDetail = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div 
      className="project-detail-view"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
    >
      <div className="detail-scroll-container">
        {/* Navigation & Header */}
        <nav className="detail-nav">
          <button className="back-btn" onClick={onClose}>
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Archive
          </button>
          <div className="detail-logo">ARCH-FLOAT / {project.title}</div>
        </nav>

        {/* Project Hero Section (Stitch Style) */}
        <section className="detail-hero">
          <div className="hero-content">
            <motion.div 
              className="hero-badge"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              Engineering the Future
            </motion.div>
            <motion.h1 
              className="hero-main-title"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Precision Construction, <br/> 
              Suspended in <span className="highlight">Excellence.</span>
            </motion.h1>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              At Iron & Oak Collective, we specialize in high-concept floating 
              architecture. Our designs defy gravity, blending heavy industrial 
              precision with the ethereal lightness of modern engineering.
            </motion.p>
            
            <div className="hero-actions">
              <button className="btn-primary">Explore Project Specs</button>
              <button className="btn-outline">Technical Analysis</button>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="visual-frame">
              <img src={project.image} alt={project.title} />
              <div className="visual-overlay"></div>
            </div>
          </div>
        </section>

        {/* The Alchemy of Iron & Oak (Stitch Grid) */}
        <section className="alchemy-section">
          <div className="section-container">
            <h2 className="alchemy-title">The Alchemy of Iron & Oak</h2>
            
            <div className="alchemy-grid">
              <div className="alchemy-item">
                <span className="material-symbols-outlined alchemy-icon">architecture</span>
                <div className="alchemy-text">
                  <h3>Structural Suspension</h3>
                  <p>Utilizing advanced cantilever engineering to create living spaces that appear to hover over their landscape.</p>
                </div>
              </div>
              
              <div className="alchemy-item">
                <span className="material-symbols-outlined alchemy-icon">precision_manufacturing</span>
                <div className="alchemy-text">
                  <h3>Industrial Integrity</h3>
                  <p>We source cold-rolled industrial iron and reclaimed oak, celebrating the honesty of materials and structural truth.</p>
                </div>
              </div>

              <div className="alchemy-item">
                <span className="material-symbols-outlined alchemy-icon">terrain</span>
                <div className="alchemy-text">
                  <h3>Topographical Respect</h3>
                  <p>Our "float" philosophy minimizes ground disturbance, preserving the natural histology of your builds site.</p>
                </div>
              </div>
            </div>
            
            <div className="alchemy-blueprint">
              <div className="blueprint-info">
                <span className="blueprint-stat">15+</span>
                <p>Awards for Structural Innovation (2020-2024)</p>
              </div>
              <img src="https://images.unsplash.com/photo-1503387762-592dea58ef4e?q=80&w=2066&auto=format&fit=crop" alt="Blueprint" className="blueprint-img" />
            </div>
          </div>
        </section>

        {/* Technical Data Section */}
        <section className="tech-specs">
          <div className="section-container">
            <div className="spec-item">
              <span className="spec-label">Location</span>
              <span className="spec-value">{project.location}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Materiality</span>
              <span className="spec-value">Cold-rolled Steel / Architectural Oak</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Structural Load</span>
              <span className="spec-value">4.2 G-Force Dynamic Support</span>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
