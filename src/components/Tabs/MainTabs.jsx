import React from 'react';
import { Building2, Link as LinkIcon, Bot, Zap, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const Tab = ({ label, icon: Icon, isActive, onClick }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.05, backgroundColor: isActive ? 'transparent' : 'rgba(255,255,255,0.7)' }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.15 }}
    className={`relative flex items-center justify-center gap-2 px-4 h-10 rounded-md transition-colors duration-300 text-[14px] z-10 ${
      isActive 
        ? 'text-[#366358] font-semibold' 
        : 'text-[#666666] font-medium hover:text-[#366358]'
    }`}
  >
    {isActive && (
      <motion.div
        layoutId="active-pill"
        className="absolute inset-0 bg-white border border-gray-200 rounded-md shadow-md -z-10"
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      />
    )}
    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
    {label}
  </motion.button>
);

const MainTabs = ({ activeTab, onChange }) => {
  const tabs = [
    { label: 'Business Configuration', icon: Building2 },
    { label: 'Connections', icon: LinkIcon },
    { label: 'Agents', icon: Bot },
    { label: 'Triggers', icon: Zap },
    { label: 'Tools', icon: Wrench },
  ];

  return (
    <motion.div 
      className="bg-gray-100/50 border border-gray-200 rounded-lg p-1.5 flex items-center gap-2 mb-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      {tabs.map((tab) => (
        <Tab
          key={tab.label}
          label={tab.label}
          icon={tab.icon}
          isActive={activeTab === tab.label}
          onClick={() => onChange(tab.label)}
        />
      ))}
    </motion.div>
  );
};

export default MainTabs;
