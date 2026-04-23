import React from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

const Pagination = () => {
  return (
    <div className="flex items-center justify-end mt-3 gap-2 text-[#666] font-medium text-[12px] h-8">
      <div>Total 10 items</div>
      
      <div className="flex items-center gap-1">
        <button className="p-1 hover:bg-gray-100 rounded transition-colors disabled:opacity-30 text-[#999]" disabled>
          <ChevronLeft size={14} />
        </button>
        <button className="w-6 h-6 flex items-center justify-center bg-primary-50 text-primary-700 rounded border border-primary-200 font-semibold text-[11px]">1</button>
        <button className="p-1 hover:bg-gray-100 rounded transition-colors disabled:opacity-30 text-[#999]" disabled>
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="flex items-center gap-1.5 border border-gray-200 rounded px-2 h-7 bg-white hover:border-gray-300 cursor-pointer transition-all text-[#1A1A1A]">
        <span>10 / page</span>
        <ChevronDown size={12} className="text-[#999]" />
      </div>
    </div>
  );
};

export default Pagination;
