import React from 'react';
import { Fingerprint } from 'lucide-react';
import { motion } from 'framer-motion';

const CanvasNode = ({ id, name, status, color, x, y, onDrag }) => {
  const isOnline = status === 'Online';
  const themeColor = color || (isOnline ? '#00E5FF' : '#FF4D4D');

  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragEnd={(e, info) => onDrag(id, info)}
      initial={{ scale: 0.5, opacity: 0, x, y: y - 20 }}
      animate={{ scale: 1, opacity: 1, x, y }}
      whileDrag={{ 
        scale: 1.05, 
        zIndex: 100,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="absolute cursor-grab active:cursor-grabbing"
      style={{ left: 0, top: 0 }}
    >
      <div 
        className="bg-gradient-to-br from-[#FAFBFC] to-[#F0F3F5] rounded-[28px] p-6 w-[220px] flex flex-col items-center border border-white"
        style={{
          boxShadow: "0 10px 30px rgba(0,0,0,0.06), inset 0 2px 4px rgba(255,255,255,1)"
        }}
      >
        <h3 
          className="text-[17px] font-bold text-center leading-tight tracking-wider mb-[30px]"
          style={{ color: themeColor, fontFamily: "'Orbitron', sans-serif" }}
        >
          {name.replace('_', ' ')}
        </h3>
        
        {/* Recessed well with raised inner button */}
        <div 
          className="w-[72px] h-[72px] rounded-full flex items-center justify-center bg-[#EBEFF2] mb-[4px]"
          style={{ boxShadow: "inset 4px 4px 8px #d1d9e6, inset -4px -4px 8px #ffffff" }}
        >
          <div 
            className="w-[52px] h-[52px] rounded-full flex items-center justify-center bg-white"
            style={{ boxShadow: "4px 4px 8px #d1d9e6, -4px -4px 8px #ffffff" }}
          >
            <Fingerprint size={28} strokeWidth={2} style={{ color: themeColor }} />
          </div>
        </div>
        
        <span 
          className="text-[11px] font-bold tracking-[0.15em] mb-[16px] capitalize"
          style={{ color: themeColor, fontFamily: "'Orbitron', sans-serif" }}
        >
          {status}
        </span>

        <div className="flex gap-[8px] mb-2">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="w-2 h-2 rounded-full shadow-[inset_1px_1px_2px_rgba(0,0,0,0.15)]"
              style={{ backgroundColor: isOnline ? themeColor : (i === 2 ? themeColor : '#DCE3EB') }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default CanvasNode;

