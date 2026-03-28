import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    id: "01",
    title: "Industrial Structuralism",
    desc: "Heavy-duty cold-rolled iron frameworks designed for extreme load-bearing and complex geometries.",
    image: "https://tse3.mm.bing.net/th/id/OIP.HI08U-knj8pZypKDNsL3nAHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
    tags: ["Ironwork", "Precision"]
  },
  {
    id: "02",
    title: "Bespoke Suspension",
    desc: "Advanced high-tensile steel cable systems for cantilevered floors and floating architectural walkways.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop",
    tags: ["Tensile", "Engineering"]
  },
  {
    id: "03",
    title: "Hybrid Materiality",
    desc: "Seamlessly integrating modern industrial metal with premium architectural oak for a timeless aesthetic.",
    image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=2072&auto=format&fit=crop",
    tags: ["Materials", "Craft"]
  },
  {
    id: "04",
    title: "Digital Physics Modeling",
    desc: "Real-time structural simulations using digital twins to ensure absolute seismic and wind stability.",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop",
    tags: ["Simulation", "Data"]
  }
];

const Services = () => {
  return (
    <section id="services" className="services-section blueprint-dots">
      <div className="section-container">
        <div className="services-header">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="service-badge"
          >
            Our Expertise
          </motion.div>
          <div className="header-flex">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-title"
            >
              ARCHITECTURAL <br/> SOLUTIONS
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="services-intro"
            >
              Pushing the boundaries of modern physics through precise engineering 
              and hand-crafted materiality. We specialize in structures that redefine 
              permanence and weightlessness.
            </motion.p>
          </div>
        </div>

        <div className="services-layout">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="service-entry"
            >
              <div className="service-visual">
                <img src={service.image} alt={service.title} />
                <div className="service-overlay"></div>
                <div className="service-count">{service.id}</div>
              </div>
              <div className="service-data">
                <div className="service-tags">
                  {service.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                <h3 className="service-headline">{service.title}</h3>
                <p className="service-summary">{service.desc}</p>
                <div className="service-action">
                  <span>Technical Specs</span>
                  <span className="material-symbols-outlined">trending_flat</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
