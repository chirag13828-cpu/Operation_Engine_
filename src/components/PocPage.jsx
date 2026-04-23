import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, ChevronDown } from 'lucide-react';
import CustomSelect from './CustomSelect';

// ─── Helpers ───────────────────────────────────────────────────────────────

const stages = [
  'Stage_1_Custom_Name',
  'Stage_2_Custom_Name',
  'Stage_3_Custom_Name',
  'Stage_4_Custom_Name',
  'Stage_5_Custom_Name',
];

const channelOptions   = ['Call', 'Email', 'Chat', 'WhatsApp'];
const timeOptions = [
  '6:00','7:00','8:00','9:00','10:00','11:00',
  '12:00','13:00','14:00','15:00','16:00','17:00',
  '18:00','19:00','20:00',
];

const inputCls = 'w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 placeholder:text-gray-300 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-150 bg-white';
const labelCls = 'block text-sm font-semibold text-gray-500 mb-1.5';


// ─── Minutes input ─────────────────────────────────────────────────────────

const MinutesInput = ({ value, onChange, placeholder }) => (
  <div className="flex items-center gap-2">
    <input
      type="number"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder || 'Enter time'}
      className={`${inputCls} flex-1`}
    />
    <span className="text-xs text-gray-400 whitespace-nowrap">minutes</span>
  </div>
);

// ─── POC Level Card ────────────────────────────────────────────────────────

const emptyPoc = () => ({
  name: '', phone: '', email: '',
  channel: '', hoursFrom: '', hoursTo: '',
  resTat: '', noRespFollowUp: '', awaitFollowUp: '',
});

const PocLevelCard = ({ level, data, onChange, onDelete, onAdd, isLast }) => {
  const set = (field) => (val) => onChange({ ...data, [field]: val });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-gray-800">POC Level {level}</h3>
        <div className="flex gap-2">
          <motion.button
            onClick={onDelete}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
            transition={{ duration: 0.15 }}
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors duration-150"
          >
            <Trash2 size={14} />
          </motion.button>
          {isLast && (
            <motion.button
              onClick={onAdd}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              transition={{ duration: 0.15 }}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-primary-500 text-primary-600 hover:bg-primary-50 transition-colors duration-150"
            >
              <Plus size={14} />
            </motion.button>
          )}
        </div>
      </div>

      {/* Row 1 — POC Name | Phone | Email */}
      <div className="grid grid-cols-3 gap-5 mb-4">
        <div>
          <label className={labelCls}>POC Name</label>
          <input className={inputCls} placeholder="Enter name" value={data.name} onChange={e => set('name')(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Phone</label>
          <input className={inputCls} placeholder="Enter phone number" value={data.phone} onChange={e => set('phone')(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Email</label>
          <input className={inputCls} placeholder="Enter email" type="email" value={data.email} onChange={e => set('email')(e.target.value)} />
        </div>
      </div>

      {/* Row 2 — Preferred Channel | Business Hours | Resolution TAT */}
      <div className="grid grid-cols-3 gap-5 mb-4">
        <div>
          <label className={labelCls}>Preferred Channel</label>
          <CustomSelect
            value={data.channel}
            onChange={set('channel')}
            options={channelOptions.map(o => ({ value: o.toLowerCase(), label: o }))}
            placeholder="Choose channel"
          />
        </div>
        <div>
          <label className={labelCls}>Business Hours</label>
          <div className="flex items-center gap-2">
            <CustomSelect
              value={data.hoursFrom}
              onChange={set('hoursFrom')}
              options={timeOptions.map(o => ({ value: o, label: o }))}
              placeholder="from"
              className="flex-1"
            />
            <span className="text-gray-400 text-sm flex-shrink-0">—</span>
            <CustomSelect
              value={data.hoursTo}
              onChange={set('hoursTo')}
              options={timeOptions.map(o => ({ value: o, label: o }))}
              placeholder="to"
              className="flex-1"
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Resolution TAT</label>
          <MinutesInput value={data.resTat} onChange={set('resTat')} />
        </div>
      </div>

      {/* Row 3 — No Response Follow Up | Awaiting Input Follow Up */}
      <div className="grid grid-cols-3 gap-5">
        <div>
          <label className={labelCls}>No Response Follow Up</label>
          <MinutesInput value={data.noRespFollowUp} onChange={set('noRespFollowUp')} />
        </div>
        <div>
          <label className={labelCls}>Awaiting Input Follow Up</label>
          <MinutesInput value={data.awaitFollowUp} onChange={set('awaitFollowUp')} />
        </div>
      </div>
    </motion.div>
  );
};

// ─── POC Page ──────────────────────────────────────────────────────────────

const pocPreFilled = {
  name: 'Agent_1', phone: '1234567890', email: 'abcdef@gmail.com',
  channel: 'Call', hoursFrom: '9:00', hoursTo: '17:00',
  resTat: '200', noRespFollowUp: '200', awaitFollowUp: '200',
};

const PocPage = () => {
  const [activeStage, setActiveStage] = useState('Stage_1_Custom_Name');
  const [pocLevels, setPocLevels]     = useState([pocPreFilled, emptyPoc()]);

  const updateLevel = (idx, data) =>
    setPocLevels(prev => prev.map((p, i) => i === idx ? data : p));

  const deleteLevel = (idx) =>
    setPocLevels(prev => prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev);

  const addLevel = () =>
    setPocLevels(prev => [...prev, emptyPoc()]);

  return (
    <motion.div
      key="poc-content"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="flex gap-6 h-[calc(100vh-230px)] overflow-hidden"
    >
      {/* ── Left: Stages panel ── */}
      <div className="w-56 flex-shrink-0">
        <h3 className="text-sm font-bold text-gray-700 mb-4 px-1">Stages</h3>
        <div className="space-y-1">
          {stages.map(stage => (
            <motion.button
              key={stage}
              onClick={() => setActiveStage(stage)}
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
                  layoutId="stage-indicator"
                  className="absolute left-0 top-1 bottom-1 w-[3px] bg-primary-500 rounded-r-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              <span className="pl-1">{stage}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ── Right: POC Level cards (Independent Scroll) ── */}
      <div className="flex-1 space-y-5 h-full overflow-y-auto pr-2 custom-scrollbar">
          <AnimatePresence mode="popLayout">
            {pocLevels.map((poc, idx) => (
              <PocLevelCard
                key={idx}
                level={idx + 1}
                data={poc}
                onChange={data => updateLevel(idx, data)}
                onDelete={() => deleteLevel(idx)}
                onAdd={addLevel}
                isLast={idx === pocLevels.length - 1}
              />
            ))}
          </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default PocPage;
