import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

const SimpleToast = ({ isVisible, message, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => { onClose(); }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        /* Full-viewport overlay — pointer-events-none so it never blocks clicks */
        <div
          className="fixed inset-0 z-[9999] pointer-events-none flex items-start justify-center"
          style={{ paddingLeft: '82px', paddingTop: '32px' }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,   scale: 1    }}
            exit={{ opacity: 0,    y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto"
          >
            <div className="bg-white/90 backdrop-blur-md border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] px-6 py-3.5 rounded-2xl flex items-center gap-3 min-w-[280px]">
              <div className="bg-primary-50 rounded-full p-1">
                <CheckCircle2 size={20} className="text-[#366358]" />
              </div>
              <span className="text-[14px] font-bold text-gray-700 flex-1">
                {message || 'Created successfully'}
              </span>
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SimpleToast;
