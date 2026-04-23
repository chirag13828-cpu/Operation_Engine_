import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Upload, ChevronDown, Check, Search } from 'lucide-react';

import CustomSelect from './CustomSelect';
import SimpleToast from './SimpleToast';

const locations = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'eu', label: 'Europe' },
  { value: 'asia', label: 'Asia' },
  { value: 'au', label: 'Australia' },
  { value: 'af', label: 'Africa' },
  { value: 'sa', label: 'South America' },
];

const inputClass = "w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-150 text-sm bg-gray-50/50 placeholder:text-gray-400";

const CreateLoBForm = ({ onBack }) => {
  const [location, setLocation] = useState(null);
  const fileInputRef = useRef(null);
  
  // Toast State
  const [toast, setToast] = useState({ isVisible: false, message: '' });

  const showToast = (message) => {
    setToast({ isVisible: true, message });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="space-y-6 relative"
    >
      {/* Global Toast */}
      <SimpleToast 
        isVisible={toast.isVisible}
        message={toast.message}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />

      <motion.div
        className="flex items-center gap-3 cursor-pointer w-fit group"
        onClick={onBack}
        whileHover={{ x: -2 }}
        transition={{ duration: 0.15 }}
      >
        <div className="p-1.5 rounded-full group-hover:bg-gray-100 transition-colors duration-150">
          <ArrowLeft size={18} className="text-gray-500" />
        </div>
        <h2 className="text-xl font-bold text-gray-700">Create New LoB</h2>
      </motion.div>

      {/* Form — overflow visible so dropdown is never clipped */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 overflow-visible">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500">LoB Name<span className="text-red-500">*</span></label>
            <input type="text" placeholder="Enter name" className={inputClass} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500">Business Name<span className="text-red-500">*</span></label>
            <input type="text" placeholder="Enter name of the business" className={inputClass} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500">Email</label>
            <input type="email" placeholder="Enter email" className={inputClass} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500">Phone</label>
            <input type="tel" placeholder="Enter number" className={inputClass} />
          </div>

          {/* Location with custom dropdown */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500">Location</label>
            <CustomSelect 
              placeholder="Select location" 
              options={locations} 
              value={location}
              onChange={setLocation}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500">Logo</label>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={(e) => console.log('File selected:', e.target.files[0])}
            />
            <motion.button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 w-[120px] py-2 border border-primary-500/60 rounded-lg text-primary-700 font-semibold text-sm hover:bg-primary-50 transition-colors duration-150"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
            >
              <Upload size={15} />
              Upload
            </motion.button>
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={onBack}
            className="px-10 py-2.5 rounded-lg border border-primary-600 text-primary-700 font-bold text-sm hover:bg-primary-50 transition-colors duration-150"
          >
            Cancel
          </motion.button>
          <motion.button
            type="button"
            onClick={() => showToast('LoB created successfully')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="px-10 py-2.5 rounded-lg bg-primary-700 text-white font-bold text-sm hover:bg-primary-800 shadow-sm transition-colors duration-150"
          >
            Create LoB
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default CreateLoBForm;
