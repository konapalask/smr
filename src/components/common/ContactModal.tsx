import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Liquid Glass Overlay Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass relative w-full max-w-2xl rounded-2xl border border-white/20 p-6 md:p-10 text-white shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white transition-colors cursor-pointer rounded-full focus:outline-none focus:ring-1 focus:ring-white"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <h3 className="text-3xl font-light">Message Received</h3>
                <p className="text-gray-300 max-w-md mx-auto">
                  Thank you for reaching out to SMR Architecture. Our studio directors will review your inquiry and connect shortly.
                </p>
              </div>
            ) : (
              <div>
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-2">
                  SMR ARCHITECTURE — CONSULTATION
                </span>
                <h2 className="text-3xl md:text-4xl font-normal tracking-tight mb-8">
                  Let's build something meaningful.
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-medium">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="E.g. Elena Rostova"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-medium">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="elena@studio.com"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-medium">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        placeholder="SMR Group"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-medium">
                        Project Type
                      </label>
                      <select
                        className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all text-sm cursor-pointer"
                      >
                        <option value="Residential">Residential Architecture</option>
                        <option value="Commercial">Commercial / Mixed-Use</option>
                        <option value="Cultural">Cultural Pavilion</option>
                        <option value="Interior">Interior & Spatial Design</option>
                        <option value="Masterplanning">Masterplanning & Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-300 mb-2 font-medium">
                      Tell us about your project
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Scope, vision, timeline, or site details..."
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-white text-black py-3.5 px-8 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 cursor-pointer text-sm tracking-wide focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    Start Conversation
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
