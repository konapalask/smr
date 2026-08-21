import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Residential Architecture',
    location: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFormData({
        name: '',
        email: '',
        projectType: 'Residential Architecture',
        location: '',
        message: '',
      });
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
          {/* Backdrop Blur & Dim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-2xl"
          />

          {/* Background Grid Pattern in Modal */}
          <div className="fixed inset-0 arch-grid-bg opacity-30 pointer-events-none" />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl rounded-2xl bg-zinc-950/95 border border-white/15 p-6 sm:p-10 md:p-12 text-white shadow-2xl z-10 my-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer border border-white/10"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 text-center space-y-5"
              >
                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 mx-auto flex items-center justify-center text-white">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-3xl sm:text-4xl font-light tracking-tight">
                  Inquiry Received.
                </h3>
                <p className="text-zinc-400 max-w-md mx-auto text-sm sm:text-base font-light leading-relaxed">
                  Thank you for reaching out. The studio directors at SMR Architects will review your brief and initiate dialogue within 24 hours.
                </p>
                <div className="pt-4">
                  <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                    MUMBAI · KYOTO · LONDON · ZURICH
                  </span>
                </div>
              </motion.div>
            ) : (
              <div>
                {/* Brand Header */}
                <div className="mb-8 space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/logosmr.png"
                      alt="SMR Architects"
                      className="h-7 w-auto object-contain"
                    />
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.25em] pl-3 border-l border-white/10">
                      CONSULTATION
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-[-0.03em] leading-tight">
                    Let's build
                    <br />
                    <span className="text-zinc-400">something meaningful.</span>
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                        Your Name / Studio
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Elena Rostova"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white focus:bg-white/[0.07] transition-all text-sm font-light"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="elena@rostova-design.com"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white focus:bg-white/[0.07] transition-all text-sm font-light"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                        Project Typology
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-all text-sm font-light cursor-pointer"
                      >
                        <option value="Residential Architecture">Residential Architecture</option>
                        <option value="Cultural Pavilion">Cultural Pavilion</option>
                        <option value="Commercial / Civic">Commercial / Civic Tower</option>
                        <option value="Biophilic Hospitality">Biophilic Hospitality</option>
                        <option value="Interior & Spatial Craft">Interior & Spatial Craft</option>
                        <option value="Masterplanning & Advisory">Masterplanning & Advisory</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                        Site Location / Territory
                      </label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="E.g. Swiss Alps, Zurich / Mumbai Coast"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white focus:bg-white/[0.07] transition-all text-sm font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                      Project Vision & Scale
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe the topographical context, architectural ambitions, approximate area, or timeline..."
                      className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-white focus:bg-white/[0.07] transition-all text-sm font-light resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-white text-black py-4 rounded-full font-semibold hover:bg-zinc-200 transition-all duration-300 cursor-pointer text-xs md:text-sm uppercase tracking-wider shadow-xl active:scale-98"
                    >
                      Start Conversation
                    </button>
                  </div>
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
