import React from 'react';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
};

const row = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.22, ease: 'easeOut' } }
};

const journeyData = Array(8).fill(null).map((_, i) => ({
  name: `Journey ${i + 1}`,
  description: 'This is a short description of the user journey',
  createdBy: 'Vishnu',
  createdOn: '27/10/2025',
  updatedBy: 'Ankitha',
}));

const columns = ['User Journey', 'Description', 'Created By', 'Created On', 'Updated By', 'Action'];

const UserJourneyTable = () => {
  return (
    <motion.div
      className="bg-white border-l border-gray-200 rounded-[2px] overflow-hidden shadow-sm"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <div className="flex flex-col">
        {/* Header */}
        <div className="grid grid-cols-[1.5fr_2.5fr_1fr_1fr_1fr_0.8fr] bg-gray-50 h-8">
          {columns.map((col) => (
            <div
              key={col}
              className={`px-3 border-r border-b border-gray-100 text-[#1A1A1A] font-semibold text-[12px] uppercase tracking-[0.04em] flex items-center ${col === 'Action' ? 'justify-center' : ''}`}
            >
              {col}
            </div>
          ))}
        </div>

        {/* Rows */}
        {journeyData.map((item, idx) => (
          <motion.div
            key={idx}
            variants={row}
            whileHover={{
              backgroundColor: 'rgba(54, 99, 88, 0.05)',
              transition: { duration: 0.15, ease: 'easeOut' }
            }}
            className="grid grid-cols-[1.5fr_2.5fr_1fr_1fr_1fr_0.8fr] group h-9"
          >
            <div className="px-3 border-r border-b border-gray-100 text-[#1A1A1A] font-medium text-[13px] truncate flex items-center">
              {item.name}
            </div>
            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center">
              {item.description}
            </div>
            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] flex items-center">
              {item.createdBy}
            </div>
            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] flex items-center">
              {item.createdOn}
            </div>
            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] flex items-center">
              {item.updatedBy}
            </div>
            <div className="px-3 border-b border-gray-100 flex items-center justify-center">
              <motion.button
                className="h-7 px-2.5 rounded-md border border-gray-200 text-[#1A1A1A] font-medium text-[12px] hover:bg-gray-100 transition-colors duration-150 shadow-sm bg-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
              >
                View
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default UserJourneyTable;
