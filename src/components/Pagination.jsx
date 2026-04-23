import React from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Pagination = ({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  if (totalPages <= 0) return null;

  return (
    <div className="flex items-center justify-end mt-3 gap-2 text-[#666] font-medium text-[12px] h-8">
      <div>Total {totalItems} items</div>
      
      <div className="flex items-center gap-1">
        <button 
          className="p-1 hover:bg-gray-100 rounded transition-colors disabled:opacity-30 text-[#999]" 
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft size={14} />
        </button>
        
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <motion.button
            key={page}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onPageChange(page)}
            className={`w-6 h-6 flex items-center justify-center rounded border font-semibold text-[11px] transition-all duration-200 ${
              currentPage === page 
                ? 'bg-primary-50 text-primary-700 border-primary-200' 
                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
            }`}
          >
            {page}
          </motion.button>
        ))}

        <button 
          className="p-1 hover:bg-gray-100 rounded transition-colors disabled:opacity-30 text-[#999]" 
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="flex items-center gap-1.5 border border-gray-200 rounded px-2 h-7 bg-white hover:border-gray-300 cursor-pointer transition-all text-[#1A1A1A]">
        <span>{itemsPerPage} / page</span>
        <ChevronDown size={12} className="text-[#999]" />
      </div>
    </div>
  );
};

export default Pagination;
