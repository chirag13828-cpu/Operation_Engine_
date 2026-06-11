import React from 'react';
import { ChevronDown, Fingerprint } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StageList = ({ stages = [], onDragStart, onDragEnd, draggingId }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_12px_40px_rgba(0,0,0,0.08)] w-[360px] flex flex-col h-[calc(100vh-180px)] mt-4">
      <div className="pt-6 px-8 pb-0">
        <h2 className="text-[24px] font-bold text-[#366358] mb-4">Stage List</h2>
        
        <div className="space-y-3 mb-6">
          <div>
            <p className="text-[11px] font-bold text-[#94A3B8] tracking-widest mb-1.5">FILTERS</p>
            <p className="text-[14px] text-[#64748B] mb-1.5 font-medium">User Journey</p>
            <div className="relative">
              <div className="w-full h-10 border border-gray-200 rounded-xl px-4 flex items-center justify-between bg-gray-50/20 cursor-pointer hover:border-gray-300 transition-colors">
                <span className="text-[#94A3B8] text-[13px]">Choose user journey</span>
                <ChevronDown size={16} className="text-[#94A3B8]" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-1">
          <p className="text-[11px] font-bold text-[#94A3B8] tracking-widest uppercase">STAGES ({stages?.length || 0})</p>
          <div className="flex items-center gap-2 cursor-pointer group">
             <div className="w-[16px] h-[16px] rounded border border-gray-200 bg-white flex items-center justify-center group-hover:border-[#366358] transition-colors"></div>
             <span className="text-[12px] text-[#64748B] font-medium">Drop all</span>
          </div>
        </div>
      </div>

      <div className={`flex-1 px-8 pb-8 space-y-2 pr-6 custom-scrollbar relative ${draggingId ? 'overflow-visible' : 'overflow-y-auto'}`}>
        <AnimatePresence>
          {stages.map((stage) => (
            <div key={stage.id} className="relative min-h-[50px]">
              {/* Empty Slot Placeholder (Shelf aesthetic) */}
              {draggingId === stage.id && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 rounded-xl bg-[#F8FAFB] border border-dashed border-gray-200 z-0 flex items-center justify-center"
                >
                  <div className="w-2/3 h-px bg-gray-200/50" />
                </motion.div>
              )}
              
              <motion.div
                drag
                dragSnapToOrigin
                onDragStart={() => onDragStart(stage)}
                onDragEnd={(e, info) => onDragEnd(e, info, stage)}
                whileHover={{ 
                  scale: 1.02, 
                  x: 8,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)",
                  borderColor: "rgba(54, 99, 88, 0.2)"
                }}
                whileTap={{ scale: 0.98, cursor: 'grabbing' }}
                whileDrag={{ 
                  scale: 1.12, 
                  rotate: 2,
                  zIndex: 1000,
                  boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.3)",
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className={`px-5 py-3 rounded-xl border transition-colors cursor-grab group relative z-10 ${
                  stage.active 
                    ? 'bg-[#F0F5F4] border-[#366358] shadow-[0_2px_10px_rgba(54,99,88,0.05)]' 
                    : 'bg-white border-gray-100 hover:bg-[#F8FAFB]'
                } ${draggingId === stage.id ? 'w-[180px] p-6 bg-[#F1F3F4] border-white/50 shadow-2xl absolute' : 'w-full'}`}
              >
                <div className={`flex flex-col ${draggingId === stage.id ? 'items-center gap-4' : 'items-start'}`}>
                  <h3 className={`font-bold transition-all duration-300 ${
                    draggingId === stage.id ? 'text-[18px] text-center leading-tight' : 'text-[14px]'
                  }`}
                  style={{ color: draggingId === stage.id ? (stage.color || '#366358') : (stage.active ? '#366358' : '#475569') }}
                  >
                    {stage.name.replace('_', ' ')}
                  </h3>

                  {draggingId === stage.id && (
                    <>
                      <div 
                        className="w-16 h-16 rounded-full flex items-center justify-center border-2"
                        style={{ borderColor: `${stage.color}40`, backgroundColor: `${stage.color}10` }}
                      >
                        <Fingerprint size={32} style={{ color: stage.color }} />
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-[12px] font-bold uppercase tracking-wider" style={{ color: stage.color }}>
                          {stage.status}
                        </span>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: i === 2 ? stage.color : `${stage.color}30` }} />
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {!draggingId && (
                    <p className="text-[11px] text-[#94A3B8] mt-0.5 leading-tight group-hover:text-[#6d9e92] transition-colors duration-300">
                      {stage.description}
                    </p>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StageList;
