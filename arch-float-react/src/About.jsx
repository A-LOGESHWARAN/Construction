import React from 'react';
import { motion } from 'framer-motion';

const processSteps = [
  {
    id: "01",
    title: "Discovery",
    desc: "We begin by analyzing the site's natural topography and light patterns to find the 'anchor point'."
  },
  {
    id: "02",
    title: "Structural Modeling",
    desc: "Precision engineering meets digital twins. We calculate load paths for optimal cantilevered suspension.",
    offset: true
  },
  {
    id: "03",
    title: "Material Curation",
    desc: "Hand-selecting reclaimed oak and cold-rolled iron that matures beautifully over time."
  },
  {
    id: "04",
    title: "The Float",
    desc: "Final assembly where individual components become a singular, weightless architectural entity.",
    offset: true
  }
];

const teamMembers = [
  {
    name: "Julian Thorne",
    role: "Founder & Lead Architect",
    desc: "Julian's vision for 'suspended living' has redefined luxury residential architecture in the Pacific Northwest.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsQt7cI1q8oz5HGoSZZ42q6OHe1-bPZbhqzHEpYS7hUJLVvqhn2I2FQuB5zkQJeX90bbZBwecEG_qdX3jodd8LU_ROZgz4C8SarCUzomR-YassoVZ460lR6I6B2r-jckU-MYnXq6fqFLjmxzR5TU0MC8L-oMT6bcVux3dBjJixfZ2sz1zm0JxJKEIdaeJtYln4KpVnxYFHaMO_wyiD3L02wnPQRryXFsFhrbQZXcjKs9Oo1yv5EQtCuo1i6_TR8NaXrEAczthTgwbt",
    quote: "Architecture is a conversation between gravity and imagination."
  },
  {
    name: "Elena Rossi",
    role: "Structural Engineer",
    desc: "A specialist in bridge dynamics, Elena ensures our most daring 'floats' remain rock solid.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARnJ6H7HUO4txqcNyXj3nKTqXoZ6bDCGcIYqZ40LyCFlOecYvTmDC1MdFbit6wB482Ys2sBwMJZWmFOn9hSi6e2W-hRwoKSzVkIJYaLISoe63taWn_ggQ-iVzvPsvhLFbGoPvab6dVJ23ZK_grgNOWHrJWpMyfB32dIAikSj806rw-smRC-D1SGaxcvayuVqmCiVVYW8sL1YapYwYCCTj1ohU8sUhzyBjGUjPVLcpN60RcM0nxCzBmUXiL2IsW9lkdszi1x0ig5U_8",
    quote: "We push steel to its absolute limit to find the beauty in the balance.",
    offset: true
  },
  {
    name: "Marcus Vane",
    role: "Master Craftsman",
    desc: "With 40 years of experience, Marcus hand-finishes every oak beam that enters an Iron & Oak project.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBptmTIGYWCTWaG6Mv6l6kZY4rNbx6UewQy3nXbjlGy9_LOJQM4rv0Rd8_jCMT8JoJC6xJvmGKiQp6wlqGml9XvXCCtuGD8IfptgLsudBUQazu4SqBCjqId30bfPfQE1OLenfCEth2NDzpbg3RQWxdCtWzA3uXi9xZYejHBYPEvQQ-X5sdTqCU6GjpdCwFTsR7wfWdwJ8wA7cm6rMnsGm5IYG9trOSEh_zDMqOo-88HxX6Nhx6fDNvBjMQFMe4xr1NYAxrXFm7xPTqL",
    quote: "The wood tells us where it wants to hang. My job is to listen."
  }
];

const About = () => {
  return (
    <div className="about-wrapper">

      <section id="team" className="team-section">
        <div className="team-header">
          <h2 className="section-title text-center">The Collective</h2>
          <p className="header-desc text-center">The masterminds behind the iron and the oak.</p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.name} className={`team-card ${member.offset ? 'offset-team' : ''}`}>
              <div className="member-visual">
                <img src={member.image} alt={member.name} className="member-img" />
                <div className="member-overlay">
                  <p className="member-quote">"{member.quote}"</p>
                </div>
              </div>
              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <span className="member-role">{member.role}</span>
                <p className="member-desc">{member.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div className="contact-info">
            <h2 className="section-title">Begin Your Float</h2>
            <p className="contact-intro">Ready to transform your vision into an architectural landmark? Let's discuss your next project.</p>
            
            <div className="contact-details">
              <div className="detail-item">
                <span className="material-symbols-outlined">location_on</span>
                <div>
                  <p className="detail-label">The Iron Foundry Studio</p>
                  <p className="detail-value">1204 Industrial Way, Suite 400<br/>Portland, OR 97201</p>
                </div>
              </div>
              <div className="detail-item">
                <span className="material-symbols-outlined">mail</span>
                <div>
                  <p className="detail-label">Inquiries</p>
                  <p className="detail-value">hello@ironandoak.com</p>
                </div>
              </div>
              <div className="detail-item">
                <span className="material-symbols-outlined">call</span>
                <div>
                  <p className="detail-label">Office</p>
                  <p className="detail-value">+1 (503) 555-0192</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            <form className="contact-form">
              <div className="form-field">
                <input type="text" placeholder="Full Name" />
              </div>
              <div className="form-field">
                <input type="email" placeholder="Email Address" />
              </div>
              <div className="form-field">
                <select defaultValue="">
                  <option value="" disabled>Select Project Type</option>
                  <option>Residential Float</option>
                  <option>Commercial Structural</option>
                  <option>Custom Installation</option>
                </select>
              </div>
              <div className="form-field">
                <textarea placeholder="Project Description" rows={4}></textarea>
              </div>
              <button className="btn-submit">
                <span>Send Inquiry</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
