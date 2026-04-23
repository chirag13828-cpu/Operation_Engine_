import React from 'react';
import { motion } from 'framer-motion';

const SettingsHeader = () => {
  return (
    <motion.header
      className="mb-[8px]"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h1 className="text-[20px] font-bold text-[#366358] uppercase leading-none">
        Settings
      </h1>
    </motion.header>
  );
};

export default SettingsHeader;
