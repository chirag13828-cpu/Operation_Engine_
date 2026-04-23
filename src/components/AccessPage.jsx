import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus } from 'lucide-react';

// ─── Shared Stages Sidebar ─────────────────────────────────────────────────

const stages = [
  'Stage_1_Custom_Name',
  'Stage_2_Custom_Name',
  'Stage_3_Custom_Name',
  'Stage_4_Custom_Name',
  'Stage_5_Custom_Name',
];

const StagesSidebar = ({ activeStage, onSelect }) => (
  <div className="w-56 flex-shrink-0">
    <h3 className="text-sm font-bold text-gray-700 mb-4 px-1">Stages</h3>
    <div className="space-y-1">
      {stages.map(stage => (
        <motion.button
          key={stage}
          onClick={() => onSelect(stage)}
          className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-colors duration-150 relative
            ${activeStage === stage
              ? 'text-primary-700 bg-primary-50/60'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          whileHover={{ x: activeStage === stage ? 0 : 2 }}
          transition={{ duration: 0.12 }}
        >
          {activeStage === stage && (
            <motion.span
              layoutId="access-stage-indicator"
              className="absolute left-0 top-1 bottom-1 w-[3px] bg-primary-500 rounded-r-full"
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            />
          )}
          <span className="pl-1">{stage}</span>
        </motion.button>
      ))}
    </div>
  </div>
);

// ─── Access Row ────────────────────────────────────────────────────────────

const emptyAgent = () => ({ designation: '', phone: '', email: '' });

const preFilled = { designation: 'Agent_1', phone: '1234567890', email: 'abcdefghijklmno@gmail.com' };

const AccessRow = ({ data, onChange, onDelete, onAdd, isLast }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, x: -20, scale: 0.97 }}
    transition={{ duration: 0.22, ease: 'easeOut' }}
    className="relative flex items-center gap-4 pl-[15px] pr-3 bg-white"
  >
    {/* Exact height green line */}
    {(data.designation || data.phone || data.email) && (
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary-500 rounded-r-sm" aria-hidden="true" />
    )}
    
    {/* Fields - reduced vertical padding */}
    <div className="flex-1 grid grid-cols-3 gap-4 py-1">
      <input
        className="w-full px-3 py-1.5 rounded border border-gray-200 text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-150 bg-white"
        placeholder="Enter designation"
        value={data.designation}
        onChange={e => onChange({ ...data, designation: e.target.value })}
      />
      <input
        className="w-full px-3 py-1.5 rounded border border-gray-200 text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-150 bg-white"
        placeholder="Enter phone"
        value={data.phone}
        onChange={e => onChange({ ...data, phone: e.target.value })}
      />
      <input
        className="w-full px-3 py-1.5 rounded border border-gray-200 text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-150 bg-white"
        placeholder="Enter email"
        type="email"
        value={data.email}
        onChange={e => onChange({ ...data, email: e.target.value })}
      />
    </div>

    {/* Actions */}
    <div className="flex gap-2 flex-shrink-0">
      <motion.button
        onClick={onDelete}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        transition={{ duration: 0.15 }}
        className="w-8 h-8 flex items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors duration-150 bg-white"
      >
        <Trash2 size={14} />
      </motion.button>
      {isLast && (
        <motion.button
          onClick={onAdd}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          transition={{ duration: 0.15 }}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-primary-500 text-primary-600 hover:bg-primary-50 transition-colors duration-150 bg-white"
        >
          <Plus size={14} />
        </motion.button>
      )}
    </div>
  </motion.div>
);

// ─── Access Page ───────────────────────────────────────────────────────────

const AccessPage = () => {
  const [activeStage, setActiveStage] = useState('Stage_1_Custom_Name');
  const [agents, setAgents] = useState([preFilled]);

  const update = (idx, data) => setAgents(prev => prev.map((a, i) => i === idx ? data : a));
  const remove = (idx) => setAgents(prev => prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev);
  const add    = () => setAgents(prev => [...prev, emptyAgent()]);

  return (
    <motion.div
      key="access-content"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="flex gap-6 pb-2"
    >
      {/* Left: Stages */}
      <StagesSidebar activeStage={activeStage} onSelect={setActiveStage} />

      {/* Right: Access Panel card - Increased max-height context */}
      <div className="flex-1 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col h-fit max-h-[calc(100vh-190px)] mb-8">
        {/* Panel header */}
        <div className="px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <h3 className="text-base font-bold text-gray-800">Access Panel</h3>
        </div>

        {/* Column headers - Fixed */}
        <div className="px-4 pt-3 pb-1 flex-shrink-0">
          <div className="flex gap-4 pl-[15px] pr-3">
            <div className="flex-1 grid grid-cols-3 gap-4">
              {['Designation', 'Phone', 'Email'].map(col => (
                <span key={col} className="text-sm font-semibold text-gray-500">{col}</span>
              ))}
            </div>
            <div className="w-[72px]" aria-hidden="true" />
          </div>
        </div>

        {/* Agent rows - Scrollable - Reduced gap with space-y-1 */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-4 space-y-1">
          <AnimatePresence mode="popLayout" initial={false}>
            {agents.map((agent, idx) => (
              <AccessRow
                key={idx}
                data={agent}
                onChange={data => update(idx, data)}
                onDelete={() => remove(idx)}
                onAdd={add}
                isLast={idx === agents.length - 1}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default AccessPage;
