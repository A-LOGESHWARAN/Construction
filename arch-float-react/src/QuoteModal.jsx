import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QuoteModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="modal-container"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <h2 className="modal-title">Request a Structural Quote</h2>
            <button className="close-btn" onClick={onClose}>
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <form className="quote-form">
            <div className="form-grid">
              <div className="form-group">
                <label>Project Type</label>
                <select defaultValue="">
                  <option value="" disabled>Select Type</option>
                  <option>Residential Float</option>
                  <option>Commercial Suspension</option>
                  <option>Civic Infrastructure</option>
                  <option>Custom Installation</option>
                </select>
              </div>
              <div className="form-group">
                <label>Site Location</label>
                <input type="text" placeholder="e.g. Portland, OR" />
              </div>
            </div>

            <div className="form-group">
              <label>Architectural Vision</label>
              <textarea placeholder="Describe the structural challenges and your aesthetic goals..." rows={4}></textarea>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Estimated Timeline</label>
                <select defaultValue="">
                  <option value="" disabled>Select Timeline</option>
                  <option>Immediate (1-3 months)</option>
                  <option>Mid-term (6-12 months)</option>
                  <option>Long-term (1+ years)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Budget Range</label>
                <select defaultValue="">
                  <option value="" disabled>Select Range</option>
                  <option>$100k - $500k</option>
                  <option>$500k - $2M</option>
                  <option>$2M - $10M</option>
                  <option>$10M+</option>
                </select>
              </div>
            </div>

            <div className="form-footer">
              <p className="footer-note">Our engineering team will review your specs within 48 hours.</p>
              <button type="submit" className="submit-btn">
                Initialize Consultation
                <span className="material-symbols-outlined">rocket_launch</span>
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuoteModal;
