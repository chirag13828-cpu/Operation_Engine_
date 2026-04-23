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
  { value: 'Location1', label: 'Location 1' },
];

const inputClass = "w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-150 text-sm bg-gray-50/50 placeholder:text-gray-400";

const ReadOnlyField = ({ label, value }) => (
  <motion.div layout className="space-y-2">
    <label className="text-sm font-semibold text-gray-500">{label}</label>
    <div className="w-full px-3 py-2 rounded-lg bg-gray-200 text-sm font-semibold text-gray-700 min-h-[38px] flex items-center">
      {value || '-'}
    </div>
  </motion.div>
);

const CreateLoBForm = ({ onBack, onCreate, onSave, showToast, initialMode = 'create', initialData = null }) => {
  const [mode, setMode] = useState(initialMode);
  const isReadOnly = mode === 'view';

  const [formData, setFormData] = useState({
    id: initialData?.id || null,
    name: initialData?.name || '',
    business: initialData?.business || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    location: initialData?.location || null
  });

  const fileInputRef = useRef(null);

  const handleAction = () => {
    if (mode === 'create') {
      if (!formData.name || !formData.business) {
        showToast('Please fill in required fields');
        return;
      }
      onCreate(formData);
    } else if (mode === 'edit') {
      onSave(formData);
      setMode('view');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="space-y-6 relative"
    >
      <motion.div
        className="flex items-center gap-3 cursor-pointer w-fit group"
        onClick={onBack}
        whileHover={{ x: -2 }}
        transition={{ duration: 0.15 }}
      >
        <div className="p-1.5 rounded-full group-hover:bg-gray-100 transition-colors duration-150">
          <ArrowLeft size={18} className="text-gray-500" />
        </div>
        <motion.h2 layout className="text-xl font-bold text-gray-700">
          {mode === 'create' ? 'Create New LoB' : formData.name}
        </motion.h2>
      </motion.div>

      {/* Form — overflow visible so dropdown is never clipped */}
      <motion.div 
        layout
        className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 overflow-visible"
      >
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">

          {isReadOnly ? (
            <>
              <ReadOnlyField label="LoB Name" value={formData.name} />
              <ReadOnlyField label="Business Name" value={formData.business} />
              <ReadOnlyField label="Email" value={formData.email} />
              <ReadOnlyField label="Phone" value={formData.phone} />
              <ReadOnlyField label="Location" value={locations.find(l => l.value === formData.location)?.label} />
              <motion.div layout className="space-y-2">
                <label className="text-sm font-semibold text-gray-500">Logo</label>
                <div className="w-[100px] h-[100px] bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                  <div className="scale-125">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="11" fill="white" stroke="#366358" strokeWidth="1.5" />
                      <path d="M16 8.5C16 8.5 15.2 7 13.2 7C11.2 7 10 8.2 10 9.8C10 11.4 11.2 12.2 12.4 12.6C13.6 13 14 13.8 14 14.6C14 15.4 12.8 16.2 11.2 16.2C9.2 16.2 8.4 14.2 8.4 14.2" stroke="#366358" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </>
          ) : (
            <>
              <motion.div layout className="space-y-2">
                <label className="text-sm font-semibold text-gray-500">LoB Name<span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter name" 
                  className={inputClass} 
                />
              </motion.div>

              <motion.div layout className="space-y-2">
                <label className="text-sm font-semibold text-gray-500">Business Name<span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  value={formData.business}
                  onChange={(e) => setFormData({...formData, business: e.target.value})}
                  placeholder="Enter name of the business" 
                  className={inputClass} 
                />
              </motion.div>

              <motion.div layout className="space-y-2">
                <label className="text-sm font-semibold text-gray-500">Email</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Enter email" 
                  className={inputClass} 
                />
              </motion.div>

              <motion.div layout className="space-y-2">
                <label className="text-sm font-semibold text-gray-500">Phone</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="Enter number" 
                  className={inputClass} 
                />
              </motion.div>

              <motion.div layout className="space-y-2">
                <label className="text-sm font-semibold text-gray-500">Location</label>
                <CustomSelect 
                  placeholder="Select location" 
                  options={locations} 
                  value={formData.location}
                  onChange={(val) => setFormData({...formData, location: val})}
                />
              </motion.div>

              <motion.div layout className="space-y-2">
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
                  className="flex items-center justify-center gap-2 w-[120px] py-2 border border-primary-500/60 rounded-lg text-primary-700 font-semibold text-sm transition-colors duration-150 hover:bg-primary-50"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                >
                  <Upload size={15} />
                  Upload
                </motion.button>
              </motion.div>
            </>
          )}
        </motion.div>

        <motion.div layout className="mt-8 flex justify-end gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={() => {
              if (mode === 'edit') setMode('view');
              else onBack();
            }}
            className="px-10 py-2.5 rounded-lg border border-primary-600 text-primary-700 font-bold text-sm hover:bg-primary-50 transition-colors duration-150"
          >
            {mode === 'edit' ? 'Cancel' : 'Back'}
          </motion.button>

          {isReadOnly ? (
            <motion.button
              type="button"
              onClick={() => setMode('edit')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="px-10 py-2.5 rounded-lg bg-primary-700 text-white font-bold text-sm hover:bg-primary-800 shadow-sm transition-colors duration-150"
            >
              Edit
            </motion.button>
          ) : (
            <motion.button
              type="button"
              onClick={handleAction}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="px-10 py-2.5 rounded-lg bg-primary-700 text-white font-bold text-sm hover:bg-primary-800 shadow-sm transition-colors duration-150"
            >
              {mode === 'edit' ? 'Save Changes' : 'Create LoB'}
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default CreateLoBForm;
