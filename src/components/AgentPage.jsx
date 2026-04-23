import React from 'react';
import { motion } from 'framer-motion';
import Pagination from './Pagination';

const AgentPage = ({ onCreateClick, onViewClick }) => {
  const data = Array(8).fill({
    name: 'Agent 1',
    business: 'Business 1',
    lang: 'Language 1',
    channel: 'Call',
    journey: 'Journey 1',
    stage: 'Stage 1',
  });

  const columns = ['Agent Name', 'Line Of Business', 'Language', 'Channel', 'Journey', 'Stage', 'Action'];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.07 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto custom-scrollbar pr-2 pb-10">
      
      {/* Header & Actions */}
      <div className="flex items-center justify-between mb-2 px-1">
        <h2 className="text-[20px] font-bold text-[#7f9fa4]">Agents</h2>
        <motion.button
          onClick={onCreateClick}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
          className="bg-primary-700 hover:bg-primary-800 text-white px-4 h-8 rounded-md font-semibold text-[13px] shadow-sm transition-colors duration-150 whitespace-nowrap"
        >
          Create Agent
        </motion.button>
      </div>

      {/* Table */}
      <motion.div
        className="bg-white border-l border-gray-200 rounded-[2px] overflow-hidden shadow-sm"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <div className="flex flex-col">
          {/* Header */}
          <div className="grid grid-cols-[1.2fr_1.5fr_1.2fr_1fr_1fr_1fr_0.8fr] bg-gray-50 h-8">
            {columns.map((col) => {
              const isCentered = col === 'Action';
              return (
                <div
                  key={col}
                  className={`px-3 border-r border-b border-gray-100 text-[#1A1A1A] font-semibold text-[12px] uppercase tracking-[0.04em] flex items-center ${isCentered ? 'justify-center' : ''}`}
                >
                  {col}
                </div>
              );
            })}
          </div>

          {/* Rows */}
          {data.map((row, idx) => (
            <motion.div
              key={idx}
              variants={item}
              whileHover={{
                backgroundColor: 'rgba(54, 99, 88, 0.05)',
                transition: { duration: 0.15, ease: 'easeOut' }
              }}
              className="grid grid-cols-[1.2fr_1.5fr_1.2fr_1fr_1fr_1fr_0.8fr] group h-9"
            >
              <div className="px-3 border-r border-b border-gray-100 text-[#1A1A1A] font-medium text-[13px] truncate flex items-center">
                {row.name}
              </div>
              <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center">
                {row.business}
              </div>
              <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center">
                {row.lang}
              </div>
              <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center">
                {row.channel}
              </div>
              <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center">
                {row.journey}
              </div>
              <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center">
                {row.stage}
              </div>
              <div className="px-3 border-b border-gray-100 flex items-center justify-center">
                <motion.button
                  className="h-7 px-2.5 rounded-md border border-gray-200 text-[#1A1A1A] font-medium text-[12px] hover:bg-gray-100 transition-colors duration-150 shadow-sm bg-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onViewClick) onViewClick(row);
                  }}
                >
                  View
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Pagination */}
      <Pagination />

    </div>
  );
};

export default AgentPage;
