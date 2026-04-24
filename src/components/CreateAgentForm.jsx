import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ArrowLeft, FileText, Activity, Wrench, XSquare, ClipboardList, Settings, Eye, EyeOff, Upload, File } from 'lucide-react';
import Pagination from './Pagination';
import CustomSelect from './CustomSelect';
import SimpleToast from './SimpleToast';

const providerOptions = [
  { value: 'gmail', label: 'Gmail' },
  { value: 'outlook', label: 'Outlook' },
  { value: 'other', label: 'Other SMTP' },
];

const portOptions = [
  { value: '465', label: '465' },
  { value: '587', label: '587' },
  { value: '25', label: '25' },
];

const securityOptions = [
  { value: 'ssl', label: 'SSL/TLS' },
  { value: 'starttls', label: 'STARTTLS' },
  { value: 'none', label: 'None' },
];

const lobOptions = [{ value: '1', label: 'Business 1' }];
const langOptions = [{ value: 'en', label: 'English' }];
const journeyOptions = [{ value: '1', label: 'Journey 1' }];
const stageOptions = [{ value: '1', label: 'Stage 1' }];

const steps = [
  { id: 'basic',     label: 'Basic Info',   Icon: FileText },
  { id: 'channel',   label: 'Channel',      Icon: Activity },
  { id: 'tools',     label: 'Tools',        Icon: Wrench },
  { id: 'variables', label: 'Variables',    Icon: XSquare },
  { id: 'sop',       label: 'SOP',          Icon: ClipboardList },
  { id: 'other',     label: 'Other Config', Icon: Settings },
];

const inputCls =
  'w-full px-3 py-2 rounded-[4px] border border-gray-200 text-sm text-gray-700 ' +
  'placeholder:text-gray-300 focus:outline-none focus:border-primary-500 ' +
  'focus:ring-1 focus:ring-primary-500 transition-all duration-150 bg-white/50';

const ReadOnlyField = ({ label, value, isTextArea = false }) => (
  <div className="space-y-1.5 flex-1">
    {label && <label className="text-sm font-semibold text-gray-500">{label}</label>}
    <div className={`w-full px-3 py-2 rounded-lg bg-gray-200 text-sm font-semibold text-gray-700 ${isTextArea ? 'min-h-[110px] items-start' : 'min-h-[38px] items-center'} flex`}>
      {value || '-'}
    </div>
  </div>
);

const COLLAPSE_AT = 80; // px scrolled before stepper morphs

const CreateAgentForm = ({ onBack, initialMode = 'create', initialData = null }) => {
  const [mode, setMode] = useState(initialMode);
  const isReadOnly = mode === 'view';

  const [activeStep, setActiveStep] = useState('basic');
  const [agentChannel, setAgentChannel] = useState('');
  const [scrollY, setScrollY] = useState(0);
  const rootRef = useRef(null);
  
  // Track scroll of the nearest scrollable ancestor
  // Track window scroll for full-page scroll
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    // Initial check
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isCollapsed = scrollY >= COLLAPSE_AT;

  // Refs for hidden inputs
  const sopInputRef = useRef(null);
  const kbInputRef = useRef(null);

  // Toast State
  const [toast, setToast] = useState({ isVisible: false, message: '' });

  const showToast = (message) => {
    setToast({ isVisible: true, message });
  };

  // Form State
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    lob: '',
    language: '',
    description: initialData?.description || '',
    journey: '',
    stage: '',
    // Email Config
    providerType: '',
    senderEmail: '',
    smtpHost: '',
    smtpPort: '',
    username: '',
    password: '',
    imapSecurity: '',
    imapHost: '',
    imapPort: '',
    // Chat Config
    chatPlatform: '',
  });
  const [toolView, setToolView] = useState({ type: 'list', data: null });
  const [toolData, setToolData] = useState({
    name: '',
    configName: '',
    modelName: '',
    description: '',
    type: '',
    status: '',
  });

  const [toolsList, setToolsList] = useState(Array(6).fill(null).map((_, i) => ({
    id: i + 1,
    name: `Tool_Name_${i + 1}`,
    configName: `Config_${i + 1}`,
    modelName: `Model_${i + 1}`,
    type: i % 2 === 0 ? 'api' : 'code',
    status: 'active',
    description: 'Highly sophisticated tool configuration for agent optimization.',
    createdBy: 'Ankitha',
    createdOn: Date.now(),
    updatedBy: 'Vishnu'
  })));

  const [variableMode, setVariableMode] = useState('input');
  const [varForm, setVarForm] = useState({ type: '', name: '' });
  const [variables, setVariables] = useState([
    { id: 1, name: 'Variable_1', description: 'This variable has been described here', type: 'Static' }
  ]);

  const [sops, setSops] = useState([
    { id: 1, name: 'Problem_solving_SOP_1', created: '28/11/2025', updated: '03/01/2025', status: 'available', checked: false },
    { id: 2, name: 'Problem_solving_SOP_2', created: '28/11/2025', updated: '03/01/2025', status: 'available', checked: false },
    { id: 3, name: 'Initiate_convo_set_1', created: '28/11/2025', updated: '03/01/2025', status: 'available', checked: false },
    { id: 4, name: 'Technical_Support_Main', created: '29/11/2025', updated: '04/01/2025', status: 'available', checked: false },
    { id: 5, name: 'Billing_Escalation_Flow', created: '30/11/2025', updated: '05/01/2025', status: 'available', checked: false },
    { id: 6, name: 'Refund_Policy_Guide', created: '01/12/2025', updated: '06/01/2025', status: 'available', checked: false },
    { id: 7, name: 'Security_Audit_Steps', created: '02/12/2025', updated: '07/01/2025', status: 'available', checked: false },
    { id: 8, name: 'Agent_Onboarding_V3', created: '03/12/2025', updated: '08/01/2025', status: 'available', checked: false },
  ]);

  const handleToggleSop = (id) => {
    setSops(prev => prev.map(sop => {
      if (sop.id === id) {
        const nextChecked = !sop.checked;
        return { 
          ...sop, 
          checked: nextChecked, 
          status: nextChecked ? 'active' : 'available' 
        };
      }
      return sop;
    }));
  };

  const [sopMode, setSopMode] = useState('list');
  const [uploadedSop, setUploadedSop] = useState(null);
  const [uploadedKb, setUploadedKb] = useState(null);

  const isFormValid = () => {
    const basicValid = formData.name && formData.lob && formData.language && agentChannel && formData.journey && formData.stage;
    let channelValid = false;
    if (agentChannel === 'email') channelValid = formData.smtpHost && formData.senderEmail;
    else if (agentChannel === 'chat') channelValid = formData.chatPlatform;
    else if (agentChannel === 'call') channelValid = true; // placeholder

    return basicValid && channelValid;
  };

  const [showPassword, setShowPassword] = useState(false);

  const updateForm = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (type) => (e) => {
    const file = e.target.files[0];
    if (file) {
      if (type === 'sop') setUploadedSop(file.name);
      else setUploadedKb(file.name);
    }
  };

  return (
    <div ref={rootRef} className="flex flex-col min-h-full relative">
      {/* Global Toast */}
      <SimpleToast 
        isVisible={toast.isVisible}
        message={toast.message}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />

      {/* Sticky Header & Morphing Stepper */}
      <motion.div 
        layout
        transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 1 }}
        className={`sticky top-0 z-30 bg-white/95 backdrop-blur-sm px-2 pt-2 transition-colors duration-300 ${isCollapsed ? 'border-b border-gray-200 pb-2 shadow-sm' : 'border-b border-gray-200 pb-6 mb-4'}`}
      >
        <motion.div 
          layout 
          transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 1 }}
          className={`flex w-full ${isCollapsed ? 'items-center justify-between flex-row' : 'flex-col items-center'}`}
        >
          {/* Header */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 1 }}
            className={`flex items-center gap-2 cursor-pointer w-fit group shrink-0 ${isCollapsed ? '' : 'self-start mb-6'}`}
            onClick={onBack}
            whileHover={{ x: -2 }}
          >
            <ChevronLeft size={isCollapsed ? 18 : 20} className="text-gray-500 group-hover:text-gray-700 transition-colors" />
            <motion.h2 
              layout 
              transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 1 }}
              className={`${isCollapsed ? 'text-[16px]' : 'text-xl'} font-bold text-gray-700 group-hover:text-gray-900 transition-colors`}
            >
              {isReadOnly ? 'View Agent' : mode === 'edit' ? 'Edit Agent' : 'Create Agent'}
            </motion.h2>
          </motion.div>

          {/* Stepper Grid to Pill Morph */}
          <motion.div 
            layout 
            transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 1 }}
            className={`flex items-center gap-3 ${isCollapsed ? 'justify-end flex-wrap' : 'justify-center w-full'}`}
          >
            {steps.map((step) => {
              const isActive = activeStep === step.id;
              const Icon = step.Icon;
              return (
                <motion.button
                  key={step.id}
                  layout
                  onClick={() => setActiveStep(step.id)}
                  whileHover={isCollapsed ? { y: -1 } : { scale: 1.02, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 1 }}
                  className={`flex ${isCollapsed ? 'items-center flex-row gap-1.5 px-3 py-1.5 rounded-full border border-transparent' : 'flex-col items-center justify-center gap-3 w-[110px] h-[72px] rounded-lg border'} transition-colors duration-150 ${
                    isActive
                      ? (isCollapsed ? 'bg-[#366358] text-white shadow-sm' : 'border-[#366358] bg-[#366358] text-white shadow-md')
                      : (isCollapsed ? 'text-gray-500 hover:bg-gray-100 hover:border-gray-200' : 'border-gray-200 bg-white text-[#666] hover:border-gray-300')
                  }`}
                >
                  <motion.div layout transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 1 }} className="flex items-center justify-center">
                    <Icon size={isCollapsed ? 14 : 24} strokeWidth={isActive ? 2 : 1.5} />
                  </motion.div>
                  <motion.span 
                    layout 
                    transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 1 }}
                    className={`${isCollapsed ? 'text-[12px] font-medium' : 'text-[12px] font-medium tracking-tight'} transition-colors ${
                      isActive ? (isCollapsed ? 'text-white' : 'text-white font-semibold') : (isCollapsed ? 'text-gray-600' : 'text-[#666]')
                    }`}
                  >
                    {step.label}
                  </motion.span>
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Form Content - flows naturally, page scrolls */}
      <motion.div layout="position" className="flex-1 px-2 pt-2 relative flex flex-col min-h-[500px]">
        <AnimatePresence mode="wait">
          {activeStep === 'basic' && (
            <motion.div
              key="basic-info"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="pb-6"
            >
              <h3 className="text-lg font-bold text-gray-700 mb-5">Basic Information</h3>
              
              <div className="grid grid-cols-3 gap-x-8 gap-y-5 text-[#1A1A1A]">
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">Agent Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter agent name" 
                    className={`${inputCls} ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
                    disabled={isReadOnly}
                    value={formData.name}
                    onChange={(e) => updateForm('name', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">Line of Business (LoB)</label>
                  <CustomSelect
                    placeholder="Select line of business"
                    options={lobOptions}
                    value={formData.lob}
                    onChange={(val) => updateForm('lob', val)}
                    disabled={isReadOnly}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">Language</label>
                  <CustomSelect
                    placeholder="Select language"
                    options={langOptions}
                    value={formData.language}
                    onChange={(val) => updateForm('language', val)}
                    disabled={isReadOnly}
                  />
                </div>

                <div className="col-span-3">
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">Description</label>
                  <textarea 
                    placeholder="Add a description" 
                    rows="4" 
                    className={`${inputCls} resize-none ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
                    disabled={isReadOnly}
                    value={formData.description}
                    onChange={(e) => updateForm('description', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">Agent Channel</label>
                  <CustomSelect
                    placeholder="Select channel"
                    options={[
                      { value: 'call', label: 'Call' },
                      { value: 'email', label: 'Email' },
                      { value: 'chat', label: 'Chat' },
                    ]}
                    value={agentChannel}
                    onChange={setAgentChannel}
                    disabled={isReadOnly}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">User Journey</label>
                  <CustomSelect
                    placeholder="Select user journey"
                    options={journeyOptions}
                    value={formData.journey}
                    onChange={(val) => updateForm('journey', val)}
                    disabled={isReadOnly}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">Stage</label>
                  <CustomSelect
                    placeholder="Select stage"
                    options={stageOptions}
                    value={formData.stage}
                    onChange={(val) => updateForm('stage', val)}
                    disabled={isReadOnly}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeStep === 'channel' && (
            <motion.div
              key="channel-setup"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="pb-6"
            >
              <h3 className="text-lg font-bold text-gray-700 mb-6">Configure Connection</h3>
              
              {!agentChannel ? (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 p-6 rounded-lg flex flex-col items-center gap-3">
                  <Activity size={32} className="text-amber-500" />
                  <p className="font-semibold text-[15px]">No Channel Selected</p>
                  <p className="text-sm text-center">Please select an agent channel in the <span className="font-bold">Basic Info</span> step before proceeding with the configuration.</p>
                  <button 
                    onClick={() => setActiveStep('basic')}
                    className="mt-2 text-[#366358] font-bold text-sm underline hover:text-[#2d5249]"
                  >
                    Go back to Basic Info
                  </button>
                </div>
              ) : agentChannel === 'call' ? (
                <div className="grid grid-cols-3 gap-x-8 gap-y-6 text-[#1A1A1A]">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5 text-gray-500">Call Type</label>
                    <CustomSelect
                      placeholder="Select call type"
                      options={[{ value: 'inbound', label: 'Inbound' }]}
                      onChange={() => {}}
                      disabled={isReadOnly}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5 text-gray-500">API Key</label>
                    <input type="text" placeholder="Enter key" className={`${inputCls} ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`} disabled={isReadOnly} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5 text-gray-500">Dialer Tpye</label>
                    <CustomSelect
                      placeholder="Choose a dialer"
                      options={[{ value: '1', label: 'Dialer 1' }]}
                      onChange={() => {}}
                      disabled={isReadOnly}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5 text-gray-500">Phone</label>
                    <CustomSelect
                      placeholder="Select dialer first"
                      options={[]}
                      onChange={() => {}}
                      disabled={isReadOnly}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5 text-gray-500">Voice</label>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <CustomSelect
                          placeholder="Select voice"
                          options={[{ value: '1', label: 'Voice 1' }]}
                          onChange={() => {}}
                          disabled={isReadOnly}
                        />
                      </div>
                      {/* Audio wave icon */}
                      <div className="flex items-center gap-[2px] text-[#366358] shrink-0">
                         <div className="w-[2px] h-[10px] bg-current rounded-full" />
                         <div className="w-[2px] h-[16px] bg-current rounded-full" />
                         <div className="w-[2px] h-[22px] bg-current rounded-full mx-[1px]" />
                         <div className="w-[2px] h-[14px] bg-current rounded-full" />
                         <div className="w-[2px] h-[8px] bg-current rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              ) : agentChannel === 'email' ? (
                <div className="grid grid-cols-1 gap-y-10">
                  {/* Provider */}
                  <div className="max-w-[340px]">
                    <label className="block text-sm font-semibold mb-1.5 text-gray-500">Provider Type</label>
                    <CustomSelect
                      placeholder="Select email provider"
                      options={providerOptions}
                      value={formData.providerType}
                      onChange={(val) => updateForm('providerType', val)}
                      disabled={isReadOnly}
                    />
                  </div>

                  {/* SMTP Section */}
                  <div className="space-y-6">
                    <h4 className="text-sm font-bold text-gray-700 tracking-widest border-b border-gray-100 pb-2">SMTP</h4>
                    <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Sender Email</label>
                        <input
                          type="email"
                          placeholder="Enter sender email"
                          className={`${inputCls} ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
                          value={formData.senderEmail}
                          onChange={(e) => updateForm('senderEmail', e.target.value)}
                          disabled={isReadOnly}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Host</label>
                        <input
                          type="text"
                          placeholder="smtp.gmail.com"
                          className={`${inputCls} ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
                          value={formData.smtpHost}
                          onChange={(e) => updateForm('smtpHost', e.target.value)}
                          disabled={isReadOnly}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Port</label>
                        <CustomSelect
                          placeholder="Select SMTP port"
                          options={portOptions}
                          value={formData.smtpPort}
                          onChange={(val) => updateForm('smtpPort', val)}
                          disabled={isReadOnly}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Username</label>
                        <input
                          type="text"
                          placeholder="Enter username"
                          className={`${inputCls} ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
                          value={formData.username}
                          onChange={(e) => updateForm('username', e.target.value)}
                          disabled={isReadOnly}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Password</label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter password"
                            className={`${inputCls} pr-10 ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
                            value={formData.password}
                            onChange={(e) => updateForm('password', e.target.value)}
                            disabled={isReadOnly}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* IMAP Section */}
                  <div className="space-y-6">
                    <h4 className="text-sm font-bold text-gray-700 tracking-widest border-b border-gray-100 pb-2">IMAP</h4>
                    <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Connection Security</label>
                        <CustomSelect
                          placeholder="Select connection security"
                          options={securityOptions}
                          value={formData.imapSecurity}
                          onChange={(val) => updateForm('imapSecurity', val)}
                          disabled={isReadOnly}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Host</label>
                        <input
                          type="text"
                          placeholder="imap.gmail.com"
                          className={`${inputCls} ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
                          value={formData.imapHost}
                          onChange={(e) => updateForm('imapHost', e.target.value)}
                          disabled={isReadOnly}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Port</label>
                        <CustomSelect
                          placeholder="Select IMAP port"
                          options={portOptions}
                          value={formData.imapPort}
                          onChange={(val) => updateForm('imapPort', val)}
                          disabled={isReadOnly}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : agentChannel === 'chat' ? (
                <div className="max-w-[340px] pb-6">
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">Chat Platform</label>
                  <CustomSelect
                    placeholder="Select chat platform"
                    options={[
                      { value: 'whatsapp', label: 'WhatsApp' },
                      { value: 'livechat', label: 'Live Chat' },
                      { value: 'messenger', label: 'Messenger' },
                      { value: 'intercom', label: 'Intercom' },
                    ]}
                    value={formData.chatPlatform}
                    onChange={(val) => updateForm('chatPlatform', val)}
                    disabled={isReadOnly}
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-gray-50 border border-dashed border-gray-300 rounded-xl text-center">
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                    <Activity size={32} className="text-gray-400" />
                  </div>
                  <h4 className="text-lg font-bold text-[#1A1A1A] capitalize">{agentChannel} Setup</h4>
                  <p className="text-gray-500 font-medium italic mt-1">under construction</p>
                </div>
              )}
            </motion.div>
          )}

          {activeStep === 'tools' && (
            <AnimatePresence mode="wait">
              {toolView.type === 'list' ? (
                <motion.div
                  key="tools-config-list"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="pb-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-700">Tool Configuration</h3>
                    {!isReadOnly && (
                      <motion.button
                        onClick={() => {
                          setToolData({ name: '', configName: '', modelName: '', description: '', type: '', status: '' });
                          setToolView({ type: 'create', data: null });
                        }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="bg-[#366358] hover:bg-[#2d5249] text-white px-4 h-8 rounded-md font-semibold text-[13px] shadow-sm transition-colors duration-150"
                      >
                        Create Tool
                      </motion.button>
                    )}
                  </div>
                  
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <div className="flex flex-col">
                      {/* Header Row */}
                      <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr_0.8fr] bg-gray-50 h-8">
                        {['Tool Name', 'Tool Type', 'Status', 'Created By', 'Created On', 'Updated By', 'Action'].map((col) => (
                          <div
                            key={col}
                            className={`px-3 text-[#1A1A1A] font-semibold text-[12px] uppercase tracking-[0.04em] flex items-center border-r border-gray-100 ${col === 'Action' ? 'justify-center border-r-0' : ''}`}
                          >
                            {col}
                          </div>
                        ))}
                      </div>

                      {/* Rows Container */}
                      <div>
                        {toolsList.map((tool, idx) => (
                          <motion.div
                            key={tool.id}
                            whileHover={{
                              backgroundColor: 'rgba(54, 99, 88, 0.05)',
                              transition: { duration: 0.15, ease: 'easeOut' }
                            }}
                            className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr_0.8fr] group h-9"
                          >
                            <div className="px-3 border-r border-b border-gray-100 text-[#1A1A1A] font-medium text-[13px] truncate flex items-center">
                              {tool.name}
                            </div>
                            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] truncate flex items-center">
                              {tool.type.toUpperCase()}
                            </div>
                            <div className="px-3 border-r border-b border-gray-100 text-[11px] text-primary-700 font-bold flex items-center tracking-wider uppercase">
                              {tool.status}
                            </div>
                            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] flex items-center">
                              {tool.createdBy}
                            </div>
                            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] flex items-center">
                              {tool.id}234567890
                            </div>
                            <div className="px-3 border-r border-b border-gray-100 text-[#666] font-normal text-[13px] flex items-center">
                              {tool.updatedBy}
                            </div>
                            <div className="px-3 border-b border-gray-100 flex items-center justify-center">
                              <motion.button
                                className="h-7 px-2.5 rounded-md border border-gray-200 text-[#1A1A1A] font-medium text-[12px] hover:bg-gray-100 transition-colors duration-150 shadow-sm bg-white"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                onClick={() => {
                                  setToolData(tool);
                                  setToolView({ type: 'view', data: tool });
                                }}
                              >
                                View
                              </motion.button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Pagination />
                </motion.div>
              ) : (
                <motion.div
                  key="tool-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="pb-6"
                >
                  {/* Tool Form Header */}
                  <motion.div 
                    className="flex items-center gap-3 cursor-pointer mb-8 w-fit group"
                    onClick={() => setToolView({ type: 'list', data: null })}
                    whileHover={{ x: -2 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="p-1.5 rounded-full group-hover:bg-gray-100 transition-colors duration-150">
                      <ArrowLeft size={18} className="text-gray-500" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-700">
                      {toolView.type === 'view' ? toolData.name : toolView.type === 'edit' ? 'Edit Tool' : 'Create New Tool'}
                    </h3>
                  </motion.div>

                  <div className="grid grid-cols-3 gap-x-8 gap-y-6 text-[#1A1A1A]">
                    {toolView.type === 'view' ? (
                      <>
                        <ReadOnlyField label="Tool Name" value={toolData.name} />
                        <ReadOnlyField label="Tool Config Name" value={toolData.configName} />
                        <ReadOnlyField label="Model Tool Name" value={toolData.modelName} />
                        <ReadOnlyField label="Tool Type" value={toolData.type.toUpperCase()} />
                        <ReadOnlyField label="Status" value={toolData.status.toUpperCase()} />
                        <div />
                        <div className="col-span-3">
                          <ReadOnlyField label="Description" value={toolData.description} isTextArea />
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">Tool Name</label>
                          <input 
                            type="text" 
                            placeholder="Enter tool name" 
                            className={inputCls} 
                            value={toolData.name}
                            onChange={(e) => setToolData({ ...toolData, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">Tool Config Name</label>
                          <input 
                            type="text" 
                            placeholder="Enter configuration name" 
                            className={inputCls} 
                            value={toolData.configName}
                            onChange={(e) => setToolData({ ...toolData, configName: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">Model Tool Name</label>
                          <input 
                            type="text" 
                            placeholder="Enter model tool name" 
                            className={inputCls} 
                            value={toolData.modelName}
                            onChange={(e) => setToolData({ ...toolData, modelName: e.target.value })}
                          />
                        </div>

                        <div className="col-span-1">
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">Tool Type</label>
                          <CustomSelect
                            placeholder="Select tool type"
                            options={[{ value: 'api', label: 'API' }, { value: 'code', label: 'Code' }]}
                            value={toolData.type}
                            onChange={(val) => setToolData({ ...toolData, type: val })}
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">Status</label>
                          <CustomSelect
                            placeholder="Set status"
                            options={[{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }]}
                            value={toolData.status}
                            onChange={(val) => setToolData({ ...toolData, status: val })}
                          />
                        </div>

                        <div className="col-span-3">
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">Description</label>
                          <textarea 
                            placeholder="Add a description" 
                            rows="5" 
                            className={`${inputCls} resize-none`} 
                            value={toolData.description}
                            onChange={(e) => setToolData({ ...toolData, description: e.target.value })}
                          />
                        </div>
                      </>
                    )}
                  </div>

                  {/* Tool Form Footer */}
                  <div className="mt-12 pt-6 border-t border-gray-100 flex justify-end gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-8 h-9 rounded-md border border-gray-300 text-[#1A1A1A] font-semibold text-[13px] hover:bg-gray-50 transition-colors bg-white shadow-sm"
                      onClick={() => setToolView({ type: 'list', data: null })}
                    >
                      {toolView.type === 'edit' ? 'Cancel' : 'Back'}
                    </motion.button>
                    
                    {toolView.type === 'view' ? (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setToolView({ type: 'edit', data: toolData })}
                        className="px-8 h-9 rounded-md bg-[#366358] hover:bg-[#2d5249] text-white font-semibold text-[13px] shadow-sm transition-colors"
                      >
                        Edit
                      </motion.button>
                    ) : (
                      <div className="flex gap-4">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            showToast('Tool configuration saved');
                            if (toolView.type === 'edit') setToolView({ type: 'view', data: toolData });
                          }}
                          className="px-8 h-9 rounded-md border border-[#366358] text-[#366358] font-semibold text-[13px] hover:bg-primary-50 transition-colors bg-white shadow-sm"
                        >
                          Save
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => showToast(toolView.type === 'edit' ? 'Tool updated successfully' : 'Tool created successfully')}
                          className="px-8 h-9 rounded-md bg-[#366358] hover:bg-[#2d5249] text-white font-semibold text-[13px] shadow-sm transition-colors"
                        >
                          {toolView.type === 'edit' ? 'Save Changes' : 'Create Tool'}
                        </motion.button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          {activeStep === 'variables' && (
            <motion.div
              key="variables-config"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex gap-8 pb-6"
            >
              {/* Left Side: Variable Management Tabs */}
              <div className="w-[280px] shrink-0 sticky top-0 h-fit">
                <h3 className="text-[18px] font-bold text-gray-500 mb-6 px-1">Variable Management</h3>
                <div className="space-y-2">
                  {[
                    { key: 'input', label: 'Input Variables' },
                    { key: 'output', label: 'Output Variables' }
                  ].map((mode) => {
                    const isActive = variableMode === mode.key;
                    return (
                      <button
                        key={mode.key}
                        onClick={() => setVariableMode(mode.key)}
                        className={`w-full text-left px-4 py-3 rounded-lg font-bold text-[14px] transition-all duration-200 border-l-4 ${
                          isActive
                            ? 'bg-white shadow-sm border-[#366358] text-[#366358]'
                            : 'border-transparent text-gray-400 hover:text-gray-500 hover:bg-white/50'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

      {/* Right Side: Setup Form and List */}
              <div className="flex-1">
                <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                  {!isReadOnly && (
                    <>
                      <h3 className="text-lg font-bold text-gray-700 mb-6">Configure Variables</h3>
                      
                      {variableMode === 'input' ? (
                    <motion.div 
                      layout
                      className={`grid ${varForm.type === 'api' || varForm.type === 'derived' ? 'grid-cols-3' : 'grid-cols-2'} gap-x-8 gap-y-6 mb-8`}
                    >
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Variable Type</label>
                        <CustomSelect
                          placeholder="Select variable type"
                          options={[
                            { value: 'static', label: 'Static' },
                            { value: 'derived', label: 'Derived from tool' },
                            { value: 'api', label: 'Pulled from API' },
                          ]}
                          value={varForm.type}
                          onChange={(val) => setVarForm({ ...varForm, type: val })}
                        />
                      </div>
                      
                      {varForm.type === 'api' && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">API</label>
                          <CustomSelect
                            placeholder="Select API"
                            options={[
                              { value: 'crm_api', label: 'CRM API' },
                              { value: 'user_api', label: 'User Details API' },
                            ]}
                          />
                        </motion.div>
                      )}

                      {varForm.type === 'derived' && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">Tool</label>
                          <CustomSelect
                            placeholder="Select tool"
                            options={[
                              { value: 'tool_1', label: 'Tool 1' },
                              { value: 'tool_2', label: 'Tool 2' },
                            ]}
                          />
                        </motion.div>
                      )}

                      <motion.div layout>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Variable Name</label>
                        <CustomSelect
                          placeholder="Select variable name"
                          options={[
                            { value: 'var_1', label: 'Variable 1' },
                            { value: 'var_2', label: 'Variable 2' },
                          ]}
                          value={varForm.name}
                          onChange={(val) => setVarForm({ ...varForm, name: val })}
                        />
                      </motion.div>

                      {(varForm.type === 'api' || varForm.type === 'derived') && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="col-span-3"
                          transition={{ duration: 0.2, delay: 0.1 }}
                        >
                          <label className="block text-sm font-semibold mb-1.5 text-gray-500">Description</label>
                          <input 
                            type="text" 
                            placeholder="Enter description" 
                            className={inputCls}
                          />
                        </motion.div>
                      )}
                    </motion.div>
                  ) : (
                    <div className="grid grid-cols-3 gap-x-6 gap-y-6 mb-8">
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Variable Name</label>
                        <input 
                          type="text" 
                          placeholder="Enter name of variable" 
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Purpose</label>
                        <CustomSelect
                          placeholder="Select purpose"
                          options={[
                            { value: 'crm', label: 'Send to CRM' },
                            { value: 'future', label: 'Store for future' },
                            { value: 'comm', label: 'Communication' },
                          ]}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Type</label>
                        <CustomSelect
                          placeholder="Select type"
                          options={[
                            { value: 'extracted', label: 'Extracted' },
                            { value: 'derived', label: 'Derived' },
                          ]}
                        />
                      </div>
                      <div className="col-span-3">
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">Definition</label>
                        <input 
                          type="text" 
                          placeholder="Enter definition of the variable" 
                          className={inputCls}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end items-center gap-3 mb-8">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setVarForm({ type: '', name: '' })}
                      className="p-2 rounded-md border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors"
                      title="Clear Form"
                    >
                       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.9-9.9c1-1 2.5-1 3.4 0l4.3 4.3c1 1 1 2.5 0 3.4L10.5 21c-1 1-2.5 1-3.4 0Z"/><path d="m14 8 4.3 4.3"/></svg>
                    </motion.button>
                    <button 
                      onClick={() => showToast('Variable saved')}
                      className="px-6 py-2 rounded-md border border-gray-200 text-[#1A1A1A] font-bold text-sm hover:bg-gray-50 transition-colors shadow-sm bg-white"
                    >
                      Save
                    </button>
                    <button 
                      onClick={() => showToast('Variable created successfully')}
                      className="px-6 py-2 rounded-md bg-[#366358] text-white font-bold text-sm hover:bg-[#2d5249] transition-colors shadow-sm"
                    >
                      Create Variable
                    </button>
                  </div>
                  </>
                  )}

                  {/* List of Variables */}
                  <div className="border border-gray-100 rounded-lg overflow-hidden">
                    <div className={`grid ${variableMode === 'input' ? (!isReadOnly ? 'grid-cols-[1.5fr_2fr_1fr_1fr]' : 'grid-cols-[1.5fr_2fr_1fr]') : (!isReadOnly ? 'grid-cols-[1.5fr_1.5fr_1fr_1fr]' : 'grid-cols-[1.5fr_1.5fr_1fr]')} bg-gray-50/50 h-8 border-b border-gray-100`}>
                      {(variableMode === 'input' ? (!isReadOnly ? ['Variable', 'Description', 'Type', ''] : ['Variable', 'Description', 'Type']) : (!isReadOnly ? ['Variable', 'Purpose', 'Type', ''] : ['Variable', 'Purpose', 'Type'])).map((col) => (
                        <div key={col} className="px-3 flex items-center text-[11px] font-bold text-gray-400 border-r border-gray-100 last:border-r-0">
                          {col}
                        </div>
                      ))}
                    </div>
                    <div>
                      {variables.map((v) => (
                        <div key={v.id} className={`grid ${variableMode === 'input' ? (!isReadOnly ? 'grid-cols-[1.5fr_2fr_1fr_1fr]' : 'grid-cols-[1.5fr_2fr_1fr]') : (!isReadOnly ? 'grid-cols-[1.5fr_1.5fr_1fr_1fr]' : 'grid-cols-[1.5fr_1.5fr_1fr]')} h-11 border-b border-gray-100 last:border-b-0 group`}>
                          <div className="px-3 flex items-center border-r border-gray-100 text-[13px] font-bold text-[#1A1A1A] border-l-4 border-[#366358]">
                            {v.name}
                          </div>
                          <div className="px-3 flex items-center border-r border-gray-100 text-[13px] font-medium text-gray-500 italic">
                            {variableMode === 'input' ? v.description : 'Send to CRM'}
                          </div>
                          <div className="px-3 flex items-center border-r border-gray-100 text-[13px] font-bold text-gray-500">
                            {variableMode === 'input' ? v.type : 'Extracted'}
                          </div>
                          {!isReadOnly && (
                            <div className="px-3 flex items-center justify-center gap-2">
                               <button className="p-1 rounded hover:bg-gray-100 text-gray-300 hover:text-gray-600 transition-colors border border-gray-100">
                                 <Wrench size={14} />
                               </button>
                               <button className="p-1 rounded hover:bg-red-50 text-red-200 hover:text-red-500 transition-colors border border-red-100">
                                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                               </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeStep === 'sop' && (
            <AnimatePresence mode="wait">
              {sopMode === 'list' ? (
                <motion.div
                  key="sop-list"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="pb-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-700">SOP Configuration</h3>
                    {!isReadOnly && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSopMode('create')}
                        className="bg-[#366358] hover:bg-[#2d5249] text-white px-4 h-8 rounded-md font-bold text-[13px] shadow-sm transition-colors duration-200"
                      >
                        Create SOP
                      </motion.button>
                    )}
                  </div>

                  <div className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm">
                    <div className="grid grid-cols-[60px_1.5fr_1fr_1fr_0.8fr] bg-gray-50 h-8">
                      <div className="flex items-center justify-center border-r border-b border-gray-100" />
                      {['SOP', 'CREATED ON', 'UPDATED ON', 'STATUS'].map((col, idx, arr) => (
                        <div 
                          key={col} 
                          className={`px-3 flex items-center text-[#1A1A1A] font-semibold text-[12px] uppercase tracking-[0.04em] border-r border-b border-gray-100 ${idx === arr.length - 1 ? 'border-r-0' : ''}`}
                        >
                          {col}
                        </div>
                      ))}
                    </div>
                    <div>
                      {sops.map((sop) => (
                        <div key={sop.id} className="grid grid-cols-[60px_1.5fr_1fr_1fr_0.8fr] h-9 border-b border-gray-100 last:border-b-0 group hover:bg-gray-50/50 transition-colors">
                          <div className="flex items-center justify-center border-r border-gray-100">
                            <input 
                              type="checkbox" 
                              className={`w-4 h-4 rounded border-gray-300 accent-[#366358] ${isReadOnly ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                              checked={sop.checked}
                              onChange={() => !isReadOnly && handleToggleSop(sop.id)}
                              disabled={isReadOnly}
                            />
                          </div>
                          <div className="px-3 flex items-center border-r border-gray-100 text-[#1A1A1A] font-medium text-[13px] truncate">
                            {sop.name}
                          </div>
                          <div className="px-3 flex items-center border-r border-gray-100 text-[#666] font-normal text-[13px] truncate">
                            {sop.created}
                          </div>
                          <div className="px-3 flex items-center border-r border-gray-100 text-[#666] font-normal text-[13px] truncate">
                            {sop.updated}
                          </div>
                          <div className="px-3 flex items-center overflow-hidden">
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={sop.status}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                                className={`text-[13px] font-medium uppercase tracking-tight ${sop.status === 'active' ? 'text-[#366358]' : 'text-gray-400'}`}
                              >
                                {sop.status}
                              </motion.span>
                            </AnimatePresence>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="sop-create"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="pb-6"
                >
                  <motion.div 
                    className="flex items-center gap-3 cursor-pointer mb-5 w-fit group"
                    onClick={() => setSopMode('list')}
                    whileHover={{ x: -2 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div className="p-1.5 rounded-full group-hover:bg-gray-100 transition-colors duration-150">
                      <ArrowLeft size={18} className="text-gray-500" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-700">Create New SOP</h3>
                  </motion.div>

                  <div className="bg-white border border-gray-100 rounded-xl p-6 pt-2 shadow-sm">
                    <div className="grid grid-cols-2 gap-x-12 mb-8 mt-4">
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">SOP Name</label>
                        <input type="text" placeholder="Enter name for your sop" className={inputCls} />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5 text-gray-500">SOP Type</label>
                        <CustomSelect
                          placeholder="Select type"
                          options={[{ value: 'primary', label: 'PRIMARY' }]}
                          value="primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 pb-10">
                       {/* Upload SOP Section */}
                       <div className="bg-white border-2 border-dashed border-gray-100 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:border-primary-100 transition-colors min-h-[320px]">
                          <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.1em] mb-8">UPLOAD SOP</h5>
                          
                          {!uploadedSop ? (
                            <>
                              <div className="w-16 h-16 bg-primary-50/30 rounded-full flex items-center justify-center mb-6">
                                <Upload size={40} className="text-[#366358] opacity-80" />
                              </div>
                              <motion.button
                                 onClick={() => sopInputRef.current.click()}
                                 whileHover={{ scale: 1.02 }}
                                 whileTap={{ scale: 0.98 }}
                                 className="bg-[#366358] text-white px-4 h-8 rounded-md font-semibold text-[13px] flex items-center gap-2 mb-4"
                              >
                                 Choose TXT File <ChevronLeft size={14} className="-rotate-90" />
                              </motion.button>
                              <p className="text-[12px] text-gray-400">or drop your .txt files here (Max 5Mb)</p>
                            </>
                          ) : (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="w-full flex flex-col items-center"
                            >
                              <div className="w-20 h-20 bg-primary-50/20 rounded-xl flex items-center justify-center mb-6">
                                <File size={48} className="text-[#366358]" />
                              </div>
                              <p className="text-[13px] font-bold text-gray-700 mb-6 truncate max-w-full">
                                {uploadedSop}
                              </p>
                              <div className="flex gap-3">
                                <motion.button
                                  onClick={() => setUploadedSop(null)}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="px-6 h-8 rounded-md border border-gray-200 text-gray-600 font-semibold text-[12px] hover:bg-gray-50 transition-colors"
                                >
                                  Cancel
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="px-6 h-8 rounded-md bg-[#366358] text-white font-semibold text-[12px] shadow-sm"
                                >
                                  Upload
                                </motion.button>
                              </div>
                            </motion.div>
                          )}
                          <input type="file" ref={sopInputRef} onChange={handleFileUpload('sop')} className="hidden" accept=".txt" />
                       </div>

                       {/* Upload Knowledge Base Section */}
                       <div className="bg-white border-2 border-dashed border-gray-100 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:border-primary-100 transition-colors min-h-[320px]">
                          <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.1em] mb-8">UPLOAD KNOWLEDGE BASE</h5>
                          
                          {!uploadedKb ? (
                            <>
                              <div className="w-16 h-16 bg-primary-50/30 rounded-full flex items-center justify-center mb-6">
                                <Upload size={40} className="text-[#366358] opacity-80" />
                              </div>
                              <motion.button
                                 onClick={() => kbInputRef.current.click()}
                                 whileHover={{ scale: 1.02 }}
                                 whileTap={{ scale: 0.98 }}
                                 className="bg-[#366358] text-white px-4 h-8 rounded-md font-semibold text-[13px] flex items-center gap-2 mb-4"
                              >
                                 Choose TXT File <ChevronLeft size={14} className="-rotate-90" />
                              </motion.button>
                              <p className="text-[12px] text-gray-400">or drop your .txt files here (Max 5Mb)</p>
                            </>
                          ) : (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="w-full flex flex-col items-center"
                            >
                              <div className="w-20 h-20 bg-primary-50/20 rounded-xl flex items-center justify-center mb-6">
                                <File size={48} className="text-[#366358]" />
                              </div>
                              <p className="text-[13px] font-bold text-gray-700 mb-6 truncate max-w-full">
                                {uploadedKb}
                              </p>
                              <div className="flex gap-3">
                                <motion.button
                                  onClick={() => setUploadedKb(null)}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="px-6 h-8 rounded-md border border-gray-200 text-gray-600 font-semibold text-[12px] hover:bg-gray-50 transition-colors"
                                >
                                  Cancel
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="px-6 h-8 rounded-md bg-[#366358] text-white font-semibold text-[12px] shadow-sm"
                                >
                                  Upload
                                </motion.button>
                              </div>
                            </motion.div>
                          )}
                          <input type="file" ref={kbInputRef} onChange={handleFileUpload('kb')} className="hidden" accept=".txt" />
                       </div>
                    </div>
                  </div>

                  {/* SOP Form Actions */}
                  <div className="pt-6 flex justify-between pr-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-8 h-10 rounded-md border border-gray-300 text-[#366358] font-bold text-[14px] hover:bg-gray-50 transition-colors bg-white shadow-sm"
                      onClick={() => setSopMode('list')}
                    >
                      Cancel
                    </motion.button>
                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => showToast('SOP configuration saved')}
                        className="px-8 h-10 rounded-md border border-[#366358] text-[#366358] font-bold text-[14px] hover:bg-primary-50 transition-colors bg-white shadow-sm"
                      >
                        Save
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => showToast('SOP created successfully')}
                        className="px-8 h-10 rounded-md bg-[#366358] hover:bg-[#2d5249] text-white font-bold text-[14px] shadow-sm transition-colors"
                      >
                        Create SOP
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          {activeStep === 'other' && (
            <motion.div
              key="other-config"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="pb-6"
            >
              <h3 className="text-lg font-bold text-gray-700 mb-6">Other Configurations</h3>
              
              <div className="grid grid-cols-3 gap-x-8 gap-y-6 text-[#1A1A1A]">
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-500">Confidence Score</label>
                  <input 
                    type="text" 
                    placeholder="Set minimum confidence score" 
                    className={`${inputCls} ${isReadOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
                    disabled={isReadOnly}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-400">Agent Purpose</label>
                  <CustomSelect
                    placeholder="Select the agents purpose"
                    options={[
                      { value: 'followup', label: 'Follow up' },
                      { value: 'forward', label: 'Forward Communication' },
                      { value: 'backward', label: 'Backward Communication' },
                    ]}
                    disabled={isReadOnly}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-gray-400">Flow</label>
                  <CustomSelect
                    placeholder="Select communication flow"
                    options={[
                      { value: 'inbound', label: 'Inbound' },
                      { value: 'outbound', label: 'Outbound' },
                      { value: 'both', label: 'Both' },
                    ]}
                    disabled={isReadOnly}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Actions - Fixed at bottom of wizard card */}
      {/* Footer — inline at bottom of form, no sticky */}
      <div className="border-t border-gray-200 mt-8 pt-6 pb-10 flex justify-between pr-4 px-2">
        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 h-9 rounded-md border border-gray-200 text-[#1A1A1A] font-semibold text-[13px] hover:bg-gray-50 transition-colors shadow-sm bg-white"
          onClick={() => {
            if (mode === 'edit') setMode('view');
            else onBack();
          }}
        >
          {mode === 'edit' ? 'Cancel' : 'Back'}
        </motion.button>
        
        <div className="flex gap-4">
          {isReadOnly ? (
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode('edit')}
              className="px-8 h-8 rounded-md bg-primary-700 hover:bg-primary-800 text-white font-semibold text-[13px] shadow-sm transition-colors duration-150 flex items-center justify-center"
            >
              Edit
            </motion.button>
          ) : (
            <>
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => showToast('Agent configuration saved')}
                className="px-4 h-8 rounded-md border border-primary-600 text-primary-700 font-semibold text-[13px] hover:bg-primary-50 transition-colors duration-150 flex items-center justify-center bg-white"
              >
                Save
              </motion.button>
              <motion.button
                whileHover={isFormValid() ? { y: -1 } : {}}
                whileTap={isFormValid() ? { scale: 0.98 } : {}}
                disabled={!isFormValid()}
                onClick={() => {
                  showToast(mode === 'edit' ? 'Changes saved successfully' : 'Agent created successfully');
                  if (mode === 'edit') setMode('view');
                }}
                className={`px-4 h-8 rounded-md bg-primary-700 text-white font-semibold text-[13px] shadow-sm transition-colors duration-150 flex items-center justify-center ${
                  isFormValid() ? 'hover:bg-primary-800' : 'opacity-50 cursor-not-allowed'
                }`}
              >
                {mode === 'edit' ? 'Save Changes' : 'Create Agent'}
              </motion.button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateAgentForm;
