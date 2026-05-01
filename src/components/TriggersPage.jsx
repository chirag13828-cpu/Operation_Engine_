import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Trash2, Plus } from 'lucide-react';

// ─── Reusable Components ───────────────────────────────────────────────────

const CustomSelect = ({ value, onChange, placeholder, options = [], className = '' }) => (
  <div className={`relative ${className}`}>
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full appearance-none px-3 py-1.5 pr-8 rounded border border-gray-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 bg-white"
      style={{ color: value ? '#374151' : '#9CA3AF' }}
    >
      <option value="" disabled hidden>{placeholder}</option>
      {options.map(opt => (
        <option key={opt} value={opt} style={{ color: '#374151' }}>{opt}</option>
      ))}
    </select>
    <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
  </div>
);

const CheckboxRow = ({ checked, onChange, label, children, isLast }) => (
  <div className={`py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}>
    <div className="flex items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-gray-300 accent-[#366358] cursor-pointer"
      />
      <span className="text-sm font-medium text-gray-600">{label}</span>
    </div>
    {children && (
      <div className="mt-3 pl-7">
        {children}
      </div>
    )}
  </div>
);

const Card = ({ title, subtitle, children }) => (
  <div className="bg-white border border-gray-200 rounded-xl shadow-sm mb-3 overflow-hidden">
    <div className="px-6 py-4">
      <h3 className="text-lg font-bold text-gray-700">{title}</h3>
      {subtitle && <p className="text-sm font-medium text-gray-500 mt-1">{subtitle}</p>}
    </div>
    <div className="px-6 pb-2">
      {children}
    </div>
  </div>
);

// ─── Left Sidebar Component ────────────────────────────────────────────────
const TriggersSidebar = ({ activeAgent, onSelectAgent }) => {
  const agentsList = ['Agent_Name_1', 'Agent_Name_2', 'Agent_Name_3', 'Agent_Name_4', 'Agent_Name_5'];

  return (
    <div className="w-64 flex-shrink-0 flex flex-col">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Agents</h2>

      <div className="space-y-2">
        <h3 className="text-xs font-bold text-gray-400 tracking-wider mb-2">FILTERS</h3>
        <div className="mb-3">
          <label className="block text-sm font-semibold mb-0.5 text-gray-500">User Journey</label>
          <CustomSelect value="" onChange={() => {}} placeholder="Choose user journey" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-0.5 text-gray-500">Stage</label>
          <CustomSelect value="" onChange={() => {}} placeholder="Choose stage" />
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-xs font-bold text-gray-400 tracking-wider mb-2">AGENTS (8)</h3>
        <div className="space-y-1 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
          {['Agent_Name_1', 'Agent_Name_2', 'Agent_Name_3', 'Agent_Name_4', 'Agent_Name_5', 'Agent_Name_6', 'Agent_Name_7', 'Agent_Name_8'].map(agent => (
            <motion.button
              key={agent}
              onClick={() => onSelectAgent(agent)}
              className={`w-full text-left px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors duration-200 relative
                ${activeAgent === agent
                  ? 'text-primary-800 bg-white shadow-sm border border-gray-100'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100/50'
                }`}
              whileHover={{ x: activeAgent === agent ? 0 : 2 }}
              transition={{ duration: 0.15 }}
            >
              {activeAgent === agent && (
                <motion.span
                  layoutId="agent-active-indicator"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-primary-700 rounded-l-lg"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {agent}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Triggers Page ─────────────────────────────────────────────────────────

const TriggersPage = () => {
  const [activeAgent, setActiveAgent] = useState('Agent_Name_1');

  // Trigger States
  const [aiInbound, setAiInbound] = useState(false);
  const [aiTime, setAiTime] = useState(false);
  const [timeStatus, setTimeStatus] = useState('');
  
  const [aiDisposition, setAiDisposition] = useState(false);
  const [prevDisp, setPrevDisp] = useState('');
  const [currDisp, setCurrDisp] = useState('');

  const [aiVariable, setAiVariable] = useState(true);
  const [variables, setVariables] = useState([{ stage: '', agent: '', variable: '' }, { stage: '', agent: '', variable: '' }]);

  const [hitlUrgent, setHitlUrgent] = useState(false);
  const [hitlTat, setHitlTat] = useState(false);
  const [hitlAging, setHitlAging] = useState(false);
  const [agingMins, setAgingMins] = useState('');
  const [hitlHumanHandled, setHitlHumanHandled] = useState(false);
  const [hitlDisposition, setHitlDisposition] = useState(false);
  const [hitlDispVal, setHitlDispVal] = useState('');

  // Values representing the "default/unchanged" state
  const initialValues = {
    aiInbound: false,
    aiTime: false,
    timeStatus: '',
    aiDisposition: false,
    prevDisp: '',
    currDisp: '',
    aiVariable: true,
    variables: JSON.stringify([{ stage: '', agent: '', variable: '' }, { stage: '', agent: '', variable: '' }]),
    hitlUrgent: false,
    hitlTat: false,
    hitlAging: false,
    agingMins: '',
    hitlHumanHandled: false,
    hitlDisposition: false,
    hitlDispVal: '',
  };

  const currentValues = {
    aiInbound,
    aiTime,
    timeStatus,
    aiDisposition,
    prevDisp,
    currDisp,
    aiVariable,
    variables: JSON.stringify(variables),
    hitlUrgent,
    hitlTat,
    hitlAging,
    agingMins,
    hitlHumanHandled,
    hitlDisposition,
    hitlDispVal,
  };

  const isChanged = Object.keys(initialValues).some(key => initialValues[key] !== currentValues[key]);

  const updateVariable = (idx, field, val) =>
    setVariables(prev => prev.map((v, i) => i === idx ? { ...v, [field]: val } : v));
  const addVariable = () => setVariables(prev => [...prev, { stage: '', agent: '', variable: '' }]);
  const removeVariable = (idx) => setVariables(prev => prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev);

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] bg-gray-50 overflow-hidden">
      <div className="flex gap-8 h-full">
        {/* Left Sidebar */}
        <TriggersSidebar activeAgent={activeAgent} onSelectAgent={setActiveAgent} />

        {/* Right Content - Independent Scroll */}
        <div className="flex-1 max-w-[840px] px-2 h-[calc(100vh-140px)] overflow-y-auto pr-4 custom-scrollbar">
          {/* Agent Details Card */}
          <Card title="Agent Details">
            <div className="grid grid-cols-3 gap-6 pb-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-gray-500">Purpose</label>
                <div className="w-full px-3 py-2 rounded bg-gray-200 text-sm font-semibold text-gray-700">Follow up</div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-gray-500">Channel</label>
                <div className="w-full px-3 py-2 rounded bg-gray-200 text-sm font-semibold text-gray-700">Call</div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-gray-500">Flow</label>
                <div className="w-full px-3 py-2 rounded bg-gray-200 text-sm font-semibold text-gray-700">Outbound</div>
              </div>
            </div>
          </Card>

          {/* Trigger for AI Agents */}
          <Card title="Trigger for AI Agents" subtitle="Agent acts when">
            <div className="mb-4">
              
              <CheckboxRow checked={aiInbound} onChange={setAiInbound} label="An inbound request is made" />

              <CheckboxRow checked={aiTime} onChange={setAiTime} label="Time based triggers">
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span>status is</span>
                  <CustomSelect 
                    value={timeStatus} 
                    onChange={setTimeStatus} 
                    placeholder="Choose type" 
                    options={['follow up without connection', 'follow up for information', 'TAT at POC level 1', 'TAT at POC level 2']} 
                    className="w-64" 
                  />
                </div>
              </CheckboxRow>

              <CheckboxRow checked={aiDisposition} onChange={setAiDisposition} label="Disposition based triggers">
                <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
                  <span>With the previous disposition as</span>
                  <CustomSelect value={prevDisp} onChange={setPrevDisp} placeholder="Choose disposition" options={['Resolved', 'Pending', 'Escalated']} className="w-[180px]" />
                  <span>and the current disposition is</span>
                  <CustomSelect value={currDisp} onChange={setCurrDisp} placeholder="Choose disposition" options={['Resolved', 'Pending', 'Escalated']} className="w-[180px]" />
                </div>
              </CheckboxRow>

              <CheckboxRow checked={aiVariable} onChange={setAiVariable} label="Variable based triggers" isLast>
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {variables.map((v, idx) => (
                      <motion.div
                        key={idx}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex items-center gap-3 text-sm text-gray-500"
                      >
                        {idx > 0 && <span className="bg-primary-800 text-white font-bold text-[11px] px-2 py-1 rounded">AND</span>}
                        <span>having</span>
                        <CustomSelect value={v.stage} onChange={val => updateVariable(idx, 'stage', val)} placeholder="Choose stage" options={['Stage 1', 'Stage 2']} className="w-36" />
                        <span>stage,</span>
                        <CustomSelect value={v.agent} onChange={val => updateVariable(idx, 'agent', val)} placeholder="Choose agent" options={['Agent 1', 'Agent 2']} className="w-36" />
                        <span>agent and</span>
                        <CustomSelect value={v.variable} onChange={val => updateVariable(idx, 'variable', val)} placeholder="Choose variable" options={['Var A', 'Var B']} className="w-[140px]" />
                        
                        <div className="flex gap-1.5 ml-1">
                          <motion.button onClick={() => removeVariable(idx)} whileHover={{ scale: 1.05 }} className="w-7 h-7 flex items-center justify-center rounded border border-red-200 text-red-500 hover:bg-red-50">
                            <Trash2 size={13} />
                          </motion.button>
                          {idx === variables.length - 1 && (
                            <motion.button onClick={addVariable} whileHover={{ scale: 1.05 }} className="w-7 h-7 flex items-center justify-center rounded border border-primary-500 text-primary-600 hover:bg-primary-50">
                              <Plus size={13} />
                            </motion.button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </CheckboxRow>

            </div>
          </Card>

          {/* Triggers for Human In The Loop (HITL) */}
          <Card title="Triggers for Human In The Loop (HITL)" subtitle="Redirect to a human agent when">
             <div className="mb-4">
               <CheckboxRow checked={hitlUrgent} onChange={setHitlUrgent} label="Ticket has priority, VIP status or is urgent" />
               <CheckboxRow checked={hitlTat} onChange={setHitlTat} label="Stage Turn Around Time (TAT) is breached" />
               <CheckboxRow checked={hitlAging} onChange={setHitlAging} label={
                 <div className="flex items-center gap-2 font-normal">
                   Ticket aging at the current stage crosses 
                   <input 
                    type="text" 
                    value={agingMins}
                    onChange={(e) => setAgingMins(e.target.value)}
                    className="w-16 px-2 py-1 rounded border border-gray-200 focus:outline-none focus:border-primary-500 text-center" 
                  /> 
                   minutes
                 </div>
               } />
               <CheckboxRow checked={hitlHumanHandled} onChange={setHitlHumanHandled} label="Any stage for the given user journey has been handled by the human" />
               <CheckboxRow checked={hitlDisposition} onChange={setHitlDisposition} isLast label={
                 <div className="flex items-center gap-2 font-normal">
                   Ticket disposition is:
                   <CustomSelect value={hitlDispVal} onChange={setHitlDispVal} placeholder="Choose disposition" options={['Critical', 'Spam', 'Feedback']} className="w-48 ml-2" />
                 </div>
               } />
             </div>
          </Card>

          {/* Bottom Actions */}
          <div className="mt-6 pt-5 border-t border-gray-200 flex justify-between">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-2.5 rounded-lg border border-gray-300 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors"
                onClick={() => {}}
              >
                Cancel
              </motion.button>
              
              <motion.button
                disabled={!isChanged}
                whileHover={isChanged ? { scale: 1.02 } : {}}
                whileTap={isChanged ? { scale: 0.98 } : {}}
                className={`px-8 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition-all duration-200 ${
                  isChanged 
                    ? 'bg-primary-700 hover:bg-primary-800 text-white cursor-pointer' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Set Triggers
              </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TriggersPage;
