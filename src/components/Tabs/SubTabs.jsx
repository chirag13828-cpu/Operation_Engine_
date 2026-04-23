import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SubTabs = ({ activeTab, onTabChange, onCreateClick, isCreateMode }) => {
  const tabs = ['LoB', 'User Journey', "POC's", 'Access'];
  const buttonLabel = activeTab === 'User Journey' ? 'Create User Journey' : 'Create LoB';
  const showButton = (activeTab === 'LoB' || activeTab === 'User Journey') && !isCreateMode;

  return (
    <motion.div
      // items-end: all children align to the bottom border — prevents bar height shift
      // The button is always in DOM (invisible when not needed) so layout never shifts
      className="flex items-end justify-between border-b border-gray-200 mb-[16px] relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      {/* Tab buttons */}
      <div className="flex gap-4">
        {tabs.map((tab) => (
          <motion.button
            key={tab}
            onClick={() => onTabChange(tab)}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(54,99,88,0.03)' }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center justify-center px-3 h-9 text-[13px] rounded-t-md transition-colors duration-150 relative ${
              activeTab === tab
                ? 'text-[#366358] font-semibold z-20'
                : 'text-[#666666] font-medium hover:text-[#366358] z-10'
            }`}
            style={{ marginBottom: '-1px' }}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="active-underline"
                className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#366358] rounded-t-full z-30"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/*
        Always rendered container — keeps bar height NEVER shifts.
        AnimatePresence handles the smooth push/pull transition of action buttons.
      */}
      <div className="pb-2 h-10 w-auto flex-shrink-0 relative flex justify-end items-center overflow-visible">
        <AnimatePresence mode="wait">
          {showButton && (
            <motion.button
              key={buttonLabel}
              onClick={onCreateClick}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="bg-primary-700 text-white px-4 h-8 rounded-md font-semibold text-[13px] shadow-sm whitespace-nowrap hover:bg-primary-800 cursor-pointer transition-colors duration-150"
              whileHover={{ y: -1 }}
              whileTap={{ y: 0 }}
            >
              {buttonLabel}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default SubTabs;
