import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import About from './About';
import Hero from './Hero';
import Services from './Services';
import QuoteModal from './QuoteModal';
import ProjectDetail from './ProjectDetail';
import './App.css';

const projects = [
  {
    id: 1,
    title: "The Obsidian Tower",
    category: "Commercial",
    location: "London, UK",
    desc: "A 45-story commercial marvel utilizing an external exoskeleton to maximize interior transparency and structural integrity.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJShDkHgg9wQJ1WRX-8k2TySSo9yAY_vZZ7NgNo4StgJKrCvKyPZoU8abO0L3OASV05_2IQ62bTxXxqUnKX5xawx8TAcpoUwpvyYfbDjLA4tzYfKZkkdnVjS7Lrbl2wh6nQ6tKQyDeQWZiAoUiy4h7DKLvvUVYvbm7LnRz_IPmQ8F3qnS0_aQ6DLXUMI-bz6n-py6HE7IaY6SFMbNyy96eyB333wXC9IgjLtipddob1o_FEd_9EDeynFsDdxHhveHarv2q8ix8s-Yk",
    offset: false
  },
  {
    id: 2,
    title: "Glass Bridge Residences",
    category: "Residential",
    location: "Zermatt, CH",
    desc: "Three luxury villas suspended over a natural ravine, connected by a high-tensile glass walkway system.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwri3PDokmMI6-b3Fo0s6QYXKDEcBOVtfbK5pN5ugs13VDzyNlyuYSpvQEGafFq9awLoS1xa997ZOmT4VagPFjOP8nXYbXdD9EZPwrq4hsY5ivV6Zxwp_1r-UAtOFtz3vncmW2UydS_50BBZLHO4-gS4q3qzeIX7Z7_JQr9BvV0SnxMpNIoE1DGeca1N6jnw2H0CmfiX-JePU-ue6LEkztndDb1gaZsmbA6w_ATU3sScd9I4913giphs7agPRCOEk66ngfBNz2FCpW",
    offset: true
  },
  {
    id: 3,
    title: "Velo-Link Span",
    category: "Infrastructure",
    location: "Copenhagen, DK",
    desc: "An ultra-lightweight carbon fiber pedestrian bridge redefining connectivity with zero mid-river support.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0yZiGKBbQukiNun2BvhWuhi7OAJyNyDPk-IEN3AN8IIkkLSc37TbFrAeIe1q2B0RGm83UJIIQclQHmKeMyg7IAUd3uIoxetJUwbLZ9X1d2JfO4IT6dPZTxGizsPFyf4BBQGBqVY7uMOLOtyOqZVQIF7Ba0guVpFo6G7aOseesJ4Lk8KeZ_KBEe4nl-7C31R6jxRfiA4JiTohYTHjuUNliqQs5Lr5I6d2iSsOayyL4-qWWe4T50nvdT9FNs6QzTyWaLgiaH5MREK4I",
    offset: false
  },
  {
    id: 4,
    title: "The Brutalist Loft",
    category: "Commercial",
    location: "Berlin, DE",
    desc: "Redefining office space through raw materiality and high-precision mechanical suspension of work modules.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTY6n-lMTT65v_Y0hkXZpfdMIbpudN0dJUSMiWx0FOwzYTIvDmMeFfpf5zRcgX1Az_o3P95wQHr263G8F4ZVLOquJWLpajiXvQQGjvPG5z7YVR0LgHdHHPSWR8ocovbRiAVQ4fY9cgiLfSj4IibpI3-UnJjixjSVVas3dI2gq5YVSDLXhY-9w7PzmIYut3U6OMqO5fw6i0nf3SgM1QBPrUXDHhzl3wTEwlTAtbqpMoLgq0cZn_-zQ19qpREjJjAtmClbvGMnVwkn0Y",
    offset: false
  },
  {
    id: 5,
    title: "Sky-Light Terminal",
    category: "Infrastructure",
    location: "Singapore, SG",
    desc: "A modular airport terminal design that utilizes magnetic suspension for dynamic interior layout reconfiguration.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfCfisu6bUHGRjy44AXihRki0CHihVZPddsuiEevBXx3YyfA8bJwBr3RWCeuEMF9WvhZ0b8AHHM-GlZDD4J4g-KWXLOZGJUo99NLq2n-7NLNLZeApQj31ZXrxkBtey-DXpsWMg2d9-lXWoVrHzUtrnCkf-dthRVOxHOKyVEUlBEkH5wH9Ds-0kx84YhaGpdxfifMg-Tv3ZaQrcjV7xgCQ5VlrXhNZLbyqzvB9bA-oUuJEMgsPxTbchx_KwxzS_MUiDTNpgNXEDEi8p",
    offset: true
  },
  {
    id: 6,
    title: "Helix Courtyard",
    category: "Residential",
    location: "Tokyo, JP",
    desc: "Integrated living spaces centered around a revolutionary floating spiral garden and water filtration system.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmQ1LyA93J9DudT6roldeN1wEjfzUQqB8EQ40LbDABwrVdakqBFvN4bCppiNFJJhTosX6M4Crt-KvviOIlwYHLXFxQys-gqXIPsdRzrD5U4eDTRkhhOIXQNNvisTKLmVNQidQ6kcYV5IMDd1HOddfDkqZl2XoD40Sif3uWHrllYG6FvHQstTLt1eP-wl6dINIUxeqJq0OzZlDg49VV4CGJqiyTjM9K57GMT_hYKsW7dT15ZeBx8RpvBydPJT-UuNtd0Ny7VPOcA5hu",
    offset: false
  }
];

const App = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [filter, setFilter] = useState('All');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  useEffect(() => {
    const sections = ['hero', 'services', 'projects', 'process', 'team', 'contact'];
    
    // Intersection Observer for general scroll tracking
    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -70% 0px', // Track sections in the upper middle area
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Fallback for reaching the absolute bottom of the page
    const handleScroll = () => {
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 5) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      <div className="blueprint-grid"></div>

      <nav className="nav-fixed">
        <div className="nav-content">
          <div className="logo text-slate-900">ARCH-FLOAT</div>
          <div className="nav-links">
            <button 
              onClick={() => scrollToSection('projects')}
              className={`nav-link btn-link ${activeSection === 'projects' ? 'active' : ''}`}
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className={`nav-link btn-link ${activeSection === 'services' ? 'active' : ''}`}
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('process')}
              className={`nav-link btn-link ${activeSection === 'process' ? 'active' : ''}`}
            >
              Process
            </button>
            <button 
              onClick={() => scrollToSection('team')}
              className={`nav-link btn-link ${activeSection === 'team' ? 'active' : ''}`}
            >
              Team
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className={`nav-link btn-link ${activeSection === 'contact' ? 'active' : ''}`}
            >
              Contact
            </button>
          </div>
          <button 
            className="btn-quote"
            onClick={() => setIsQuoteOpen(true)}
          >
            Request a Quote
          </button>
        </div>
      </nav>

      <main className="main-scroll-container">
        <Hero />
        <Services />

        <section id="projects" className="main-content" style={{ paddingTop: '4rem' }}>
          <div className="filter-section" style={{ marginTop: 0 }}>
            <div className="filter-group">
              {['All', 'Commercial', 'Residential', 'Infrastructure'].map((cat) => (
                <button 
                  key={cat}
                  className={`filter-btn ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {filteredProjects.map((project, idx) => (
              <motion.div 
                key={project.id}
                className={`project-card ${project.offset ? 'offset-card' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="card-image-wrap">
                  <img src={project.image} alt={project.title} className="card-image" />
                  <div className="card-tag">{project.category}</div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-desc">{project.desc}</p>
                  <div className="card-footer">
                    <span className="location">{project.location}</span>
                    <div className="arrow-circle">
                      <span className="material-symbols-outlined">arrow_outward</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="archive-container">
            <button className="btn-archive">
              VIEW COMPLETE ARCHIVE
              <span className="material-symbols-outlined">trending_flat</span>
            </button>
          </div>
        </section>

        <About />
        
        <section className="cta-section">
          <div className="cta-box">
            <div className="cta-text">
              <h2 className="cta-title">Ready to elevate your project?</h2>
              <p className="cta-desc">
                Our engineering team specializes in suspension systems that push the boundaries 
                of modern physics.
              </p>
            </div>
            <div className="cta-btns">
              <button className="btn-primary">Schedule Consultation</button>
              <button className="btn-outline">Download Specs</button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-content">
          <div className="logo">ARCH-FLOAT</div>
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Safety Standards</a>
            <a href="#" className="footer-link">Terms of Service</a>
          </div>
          <div className="copyright">
            © 2024 Precision Suspension Engineering.
          </div>
        </div>
      </footer>

      <QuoteModal 
        isOpen={isQuoteOpen} 
        onClose={() => setIsQuoteOpen(false)} 
      />

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
