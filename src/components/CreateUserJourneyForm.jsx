import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, FileText, Building, FileCheck, Trash2, Plus } from 'lucide-react';

// ─── Step definitions ──────────────────────────────────────────────────────
const steps = [
  { id: 'journey',     label: 'Journey Details', Icon: FileText  },
  { id: 'stage',       label: 'Stage Details',   Icon: Building  },
  { id: 'disposition', label: 'Disposition',      Icon: FileCheck },
];
const stepOrder = steps.map(s => s.id);

// ─── Shared styles ─────────────────────────────────────────────────────────
const inputCls =
  'w-full px-3 py-2 rounded border border-gray-200 text-sm text-gray-700 ' +
  'placeholder:text-gray-300 focus:outline-none focus:border-primary-500 ' +
  'focus:ring-1 focus:ring-primary-500 transition-all duration-150 bg-white';

const labelCls = 'text-sm font-semibold mb-1.5 text-gray-500';

const ReadOnlyField = ({ label, value, isTextArea = false }) => (
  <motion.div layout className="space-y-1.5 flex-1">
    {label && <label className="text-sm font-semibold text-gray-500">{label}</label>}
    <div className={`w-full px-3 py-2 rounded-lg bg-gray-200 text-sm font-semibold text-gray-700 ${isTextArea ? 'min-h-[70px] items-start' : 'min-h-[38px] items-center'} flex`}>
      {value || '-'}
    </div>
  </motion.div>
);

// ─── Reusable list-editor (used by both Stage and Disposition steps) ────────
const ListEditor = ({ title, namePlaceholder, nameKey, descKey, items, setItems, isReadOnly }) => {
  const update = (idx, field, val) =>
    setItems(prev => prev.map((it, i) => (i === idx ? { ...it, [field]: val } : it)));

  const remove = (idx) =>
    setItems(prev => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));

  const add = () => setItems(prev => [...prev, { [nameKey]: '', [descKey]: '' }]);

  return (
    <div className="mb-4">
      <h3 className="text-lg font-bold text-gray-700 mb-5">{title}</h3>

      {/* Column headers */}
      <div className={`grid ${isReadOnly ? 'grid-cols-[220px_1fr]' : 'grid-cols-[220px_1fr_76px]'} gap-3 mb-2 pl-4`}>
        <span className={labelCls}>{namePlaceholder.replace('Enter ', '').replace(' name', ' Name')}</span>
        <span className={labelCls}>Description</span>
        {!isReadOnly && <span />}
      </div>

      {/* Rows */}
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {items.map((item, idx) => {
            const hasContent = item[nameKey].trim() !== '' || item[descKey].trim() !== '';
            if (isReadOnly && !hasContent) return null; // Hide empty rows in view mode

            return (
              <motion.div
                key={idx}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20, scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className={`grid ${isReadOnly ? 'grid-cols-[220px_1fr]' : 'grid-cols-[220px_1fr_76px]'} gap-3 items-center pl-3 ${
                  hasContent && !isReadOnly ? 'border-l-[3px] border-primary-500' : 'pl-[15px]'
                }`}
              >
                {isReadOnly ? (
                  <>
                    <ReadOnlyField value={item[nameKey]} />
                    <ReadOnlyField value={item[descKey]} />
                  </>
                ) : (
                  <>
                    <input
                      value={item[nameKey]}
                      onChange={e => update(idx, nameKey, e.target.value)}
                      placeholder={namePlaceholder}
                      className={inputCls}
                    />
                    <input
                      value={item[descKey]}
                      onChange={e => update(idx, descKey, e.target.value)}
                      placeholder="Enter description"
                      className={inputCls}
                    />
                    <div className="flex gap-1.5 justify-end">
                      <motion.button
                        onClick={() => remove(idx)}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.93 }}
                        transition={{ duration: 0.15 }}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors duration-150"
                        aria-label="Delete row"
                      >
                        <Trash2 size={13} />
                      </motion.button>
                      {idx === items.length - 1 && (
                        <motion.button
                          onClick={add}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.93 }}
                          transition={{ duration: 0.15 }}
                          className="w-8 h-8 flex items-center justify-center rounded-lg border border-primary-500 text-primary-600 hover:bg-primary-50 transition-colors duration-150"
                          aria-label="Add row"
                        >
                          <Plus size={13} />
                        </motion.button>
                      )}
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ─── Journey Details step ──────────────────────────────────────────────────
const JourneyDetailsStep = ({ purpose, setPurpose, description, setDescription, isReadOnly }) => {
  return (
    <div className="mb-4 space-y-4 pt-0">
      <h3 className="text-lg font-bold text-gray-700">Configure Journey</h3>

      {isReadOnly ? (
        <div className="space-y-4">
          <div className="max-w-[540px]">
            <ReadOnlyField label="Purpose" value={purpose} />
          </div>
          <ReadOnlyField label="Description" value={description} isTextArea />
        </div>
      ) : (
        <>
          {/* Purpose — constrained width */}
          <div className="max-w-[540px]">
            <label className={labelCls}>Purpose</label>
            <input
              type="text"
              value={purpose}
              onChange={e => setPurpose(e.target.value)}
              placeholder="Add the journey's purpose"
              className={inputCls}
            />
          </div>

          {/* Description — full available width */}
          <div>
            <label className={labelCls}>Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add a description"
              rows={2}
              className={`${inputCls} resize-none`}
            />
          </div>
        </>
      )}
    </div>
  );
};

// ─── Stage Details step ────────────────────────────────────────────────────
const StageDetailsStep = ({ stages, setStages, isReadOnly }) => (
  <ListEditor
    title="Configure Stage"
    namePlaceholder="Enter stage name"
    nameKey="name"
    descKey="description"
    items={stages}
    setItems={setStages}
    isReadOnly={isReadOnly}
  />
);

// ─── Disposition step ──────────────────────────────────────────────────────
const DispositionStep = ({ dispositions, setDispositions, isReadOnly }) => (
  <ListEditor
    title="Configure Disposition"
    namePlaceholder="Enter disposition name"
    nameKey="name"
    descKey="description"
    items={dispositions}
    setItems={setDispositions}
    isReadOnly={isReadOnly}
  />
);

// ─── Step card ─────────────────────────────────────────────────────────────
const StepCard = ({ step, isActive, onClick }) => (
  <motion.div
    onClick={isActive ? undefined : onClick}
    className={`flex flex-col items-center justify-center gap-2 py-4 rounded-xl border cursor-pointer select-none transition-colors ${
      isActive
        ? 'bg-white border-primary-100 shadow-md ring-1 ring-primary-100'
        : 'bg-white border-gray-200'
    }`}
    whileHover={isActive ? {} : { 
      scale: 1.02, 
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      borderColor: '#e5e7eb'
    }}
    whileTap={isActive ? {} : { scale: 0.98 }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
  >
    {/* Icon container */}
    <div
      className={`w-[56px] h-[56px] rounded-xl flex items-center justify-center transition-all duration-200 ${
        isActive ? 'bg-primary-700' : 'bg-white border-2 border-gray-100'
      }`}
    >
      <step.Icon
        size={24}
        strokeWidth={1.8}
        className={`transition-colors duration-200 ${isActive ? 'text-white' : 'text-gray-400'}`}
      />
    </div>
    <span
      className={`text-[13px] font-bold whitespace-nowrap transition-colors duration-200 ${
        isActive ? 'text-gray-800' : 'text-gray-400'
      }`}
    >
      {step.label}
    </span>
  </motion.div>
);

// ─── Main form ─────────────────────────────────────────────────────────────
const CreateUserJourneyForm = ({ onBack, onCreate, onUpdate, showToast, initialMode = 'create', initialData = null }) => {
  const [mode, setMode] = useState(initialMode);
  const isReadOnly = mode === 'view';

  const [activeStep, setActiveStep] = useState('journey');
  const [prevStep,   setPrevStep]   = useState('journey');

  // Lifted state
  const [purpose, setPurpose] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [stages, setStages] = useState(initialData?.stages || [
    { name: 'Stage_1', description: 'Describe this stage for clarity.' },
    { name: '', description: '' },
  ]);
  const [dispositions, setDispositions] = useState(initialData?.dispositions || [
    { name: 'Disposition_1', description: 'Describe this disposition.' },
    { name: '', description: '' },
  ]);

  const dir = stepOrder.indexOf(activeStep) > stepOrder.indexOf(prevStep) ? 1 : -1;

  // Stricter Validation: 
  // 1. Purpose & Desc filled
  // 2. At least one stage has BOTH name and description
  // 3. At least one disposition has BOTH name and description
  const hasValidStages = stages.some(s => s.name.trim() !== '' && s.description.trim() !== '');
  const hasValidDispositions = dispositions.some(d => d.name.trim() !== '' && d.description.trim() !== '');
  const isValid = purpose.trim() !== '' && description.trim() !== '' && hasValidStages && hasValidDispositions;

  const handleAction = () => {
    const formData = {
      id: initialData?.id || null,
      name: purpose,
      description,
      stages,
      dispositions
    };

    if (mode === 'create') {
      onCreate(formData);
    } else if (mode === 'edit') {
      onUpdate(formData);
      setMode('view');
    }
  };

  return (
    <motion.div
      key="create-journey-form"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="flex flex-col h-full overflow-hidden"
    >
      {/* Back header - Fixed */}
      <div className="flex-shrink-0">
        <motion.div
          className="flex items-center gap-1 cursor-pointer mb-2.5 w-fit group"
          onClick={onBack}
          whileHover={{ x: -2 }}
          transition={{ duration: 0.15 }}
        >
          <ChevronLeft size={20} className="text-gray-500 group-hover:text-gray-700 transition-colors" />
          <h2 className="text-xl font-bold text-gray-700 group-hover:text-gray-900 transition-colors">
            {isReadOnly ? purpose : mode === 'edit' ? 'Edit User Journey' : 'Create User Journey'}
          </h2>
        </motion.div>

        <div className="h-px bg-gray-200 mb-4" />

        {/* Step tiles — centered with constrained width */}
        <div className="max-w-[720px] mx-auto w-full mb-2.5">
          <div className="grid grid-cols-3 gap-4">
            {steps.map(step => (
              <StepCard
                key={step.id}
                step={step}
                isActive={activeStep === step.id}
                onClick={() => {
                  setPrevStep(activeStep);
                  setActiveStep(step.id);
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Step content with directional slide - Scrollable center section */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-1 pr-2 pb-6 mt-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: dir * 30 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.25, ease: 'easeOut' } }}
            exit={{ opacity: 0, x: dir * -20, transition: { duration: 0.18, ease: 'easeIn' } }}
          >
            {activeStep === 'journey' && (
              <JourneyDetailsStep 
                purpose={purpose} setPurpose={setPurpose}
                description={description} setDescription={setDescription} 
                isReadOnly={isReadOnly}
              />
            )}
            {activeStep === 'stage' && (
              <StageDetailsStep stages={stages} setStages={setStages} isReadOnly={isReadOnly} />
            )}
            {activeStep === 'disposition' && (
              <DispositionStep dispositions={dispositions} setDispositions={setDispositions} isReadOnly={isReadOnly} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom action bar - Fixed */}
      <div className="flex-shrink-0 border-t border-gray-200 pt-6 pb-2">
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => {
              if (mode === 'edit') setMode('view');
              else onBack();
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="px-8 py-2.5 rounded-lg border border-gray-300 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors duration-150"
          >
            {mode === 'edit' ? 'Cancel' : 'Back'}
          </motion.button>

          <div className="flex gap-3">
            {isReadOnly ? (
              <motion.button
                type="button"
                onClick={() => setMode('edit')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="px-10 py-2.5 rounded-lg bg-primary-700 text-white font-bold text-sm hover:bg-primary-800 shadow-sm transition-colors duration-150"
              >
                Edit
              </motion.button>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="px-8 py-2.5 rounded-lg border border-gray-300 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors duration-150"
                >
                  Save
                </motion.button>
                <motion.button
                  disabled={!isValid}
                  onClick={handleAction}
                  whileHover={isValid ? { scale: 1.02 } : {}}
                  whileTap={isValid ? { scale: 0.98 } : {}}
                  transition={{ duration: 0.15 }}
                  className={`px-8 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition-colors duration-150 ${
                    isValid 
                      ? 'bg-primary-700 hover:bg-primary-800 text-white cursor-pointer' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {mode === 'edit' ? 'Save Changes' : 'Create Journey'}
                </motion.button>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CreateUserJourneyForm;
