import React from 'react';
import Sidebar from '../components/Sidebar';
import SettingsHeader from '../components/SettingsHeader';
import MainTabs from '../components/Tabs/MainTabs';
import SubTabs from '../components/Tabs/SubTabs';
import LoBTable from '../components/Table/LoBTable';
import UserJourneyTable from '../components/Table/UserJourneyTable';
import PocPage from '../components/PocPage';
import AccessPage from '../components/AccessPage';
import Pagination from '../components/Pagination';
import CreateLoBForm from '../components/CreateLoBForm';
import CreateUserJourneyForm from '../components/CreateUserJourneyForm';
import TriggersPage from '../components/TriggersPage';
import AgentPage from '../components/AgentPage';
import CreateAgentForm from '../components/CreateAgentForm';
import SimpleToast from '../components/SimpleToast';
import { motion, AnimatePresence } from 'framer-motion';

const tabOrder = ['LoB', 'User Journey', "POC's", 'Access'];

const getDirection = (from, to) =>
  tabOrder.indexOf(to) > tabOrder.indexOf(from) ? 1 : -1;

const SettingsPage = () => {
  const [activeMainTab, setActiveMainTab] = React.useState('Business Configuration');

  // Global Toast State
  const [globalToast, setGlobalToast] = React.useState({ isVisible: false, message: '' });
  const showGlobalToast = (message) => setGlobalToast({ isVisible: true, message });

  const [activeTab, setActiveTab] = React.useState('LoB');
  const [prevTab,   setPrevTab]   = React.useState('LoB');
  // view: { type: 'list' | 'create-lob' | 'view-lob' | 'create-journey' | 'view-journey', data: any }
  const [view, setView] = React.useState({ type: 'list', data: null });
  // agentsView: { type: 'list' | 'create' | 'view', data: any }
  const [agentsView, setAgentsView] = React.useState({ type: 'list', data: null });

  // LoB State & Pagination
  const [lobList, setLobList] = React.useState(Array(10).fill(null).map((_, i) => ({
    id: i + 1,
    name: `Lob ${i + 1}`,
    business: `Business ${i + 1}`,
    email: `contact${i + 1}@business.com`,
    phone: `987654321${i}`,
    location: `Location ${i + 1}`,
    createdAt: new Date(Date.now() - i * 3600000).toISOString()
  })));
  const [lobPage, setLobPage] = React.useState(1);
  const itemsPerPage = 8;

  // User Journey State
  const [ujList, setUjList] = React.useState(Array(6).fill(null).map((_, i) => ({
    id: i + 1,
    name: `Journey ${i + 1}`,
    description: 'Standard customer journey for support inquiries.',
    createdBy: 'Admin',
    createdOn: '23/04/2026',
    updatedBy: 'System',
    stages: [
      { name: 'Initial Contact', description: 'User reaches out via chat.' },
      { name: 'Investigation', description: 'Support agent analyzes the request.' }
    ],
    dispositions: [
      { name: 'Resolved', description: 'Issue completely fixed.' },
      { name: 'Escalated', description: 'Requires tech team intervention.' }
    ]
  })));

  const handleCreateLoB = (formData) => {
    const newEntry = {
      ...formData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setLobList(prev => [newEntry, ...prev]);
    setLobPage(1);
    setView({ type: 'list', data: null });
    showGlobalToast('LoB created successfully!');
  };

  const handleUpdateLoB = (updatedData) => {
    setLobList(prev => prev.map(item => item.id === updatedData.id ? { ...item, ...updatedData } : item));
    showGlobalToast('LoB updated successfully!');
  };

  const handleCreateUJ = (formData) => {
    const newEntry = {
      ...formData,
      id: Date.now(),
      createdBy: 'You',
      createdOn: new Date().toLocaleDateString('en-GB'),
      updatedBy: 'You'
    };
    setUjList(prev => [newEntry, ...prev]);
    setView({ type: 'list', data: null });
    showGlobalToast('User Journey created successfully!');
  };

  const handleUpdateUJ = (updatedData) => {
    setUjList(prev => prev.map(item => item.id === updatedData.id ? { ...item, ...updatedData } : item));
    showGlobalToast('User Journey updated successfully!');
  };

  const paginatedLoBs = lobList.slice((lobPage - 1) * itemsPerPage, lobPage * itemsPerPage);

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setPrevTab(activeTab);
    setActiveTab(tab);
    setView({ type: 'list', data: null });
  };

  const handleCreate = () => {
    if (activeTab === 'LoB')           setView({ type: 'create-lob', data: null });
    if (activeTab === 'User Journey')  setView({ type: 'create-journey', data: null });
  };

  const handleBack = () => setView({ type: 'list', data: null });

  const dir      = getDirection(prevTab, activeTab);
  const slideIn  = { opacity: 0, x: dir * 40 };
  const slideOut = { opacity: 0, x: dir * -30 };

  // Whether to show the SubTabs bar (hidden only when creating a LoB)
  const showSubTabs = view.type !== 'create-lob' && view.type !== 'view-lob';

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <div className="sticky top-0 h-screen shrink-0 z-20">
        <Sidebar />
      </div>
      <main className="flex-1 px-6 pt-4" style={{ paddingRight: '32px' }}>
        <motion.div
          className="max-w-[1320px] mx-auto min-h-full flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <SimpleToast 
            isVisible={globalToast.isVisible}
            message={globalToast.message}
            onClose={() => setGlobalToast({ ...globalToast, isVisible: false })}
          />
          <SettingsHeader />
          <MainTabs activeTab={activeMainTab} onChange={setActiveMainTab} />

          <div className="flex-1">
            <AnimatePresence mode="wait">
              {activeMainTab === 'Triggers' && (
                <motion.div
                  key="triggers-main"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.28, ease: 'easeOut' } }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
                >
                  <TriggersPage />
                </motion.div>
              )}

              {activeMainTab === 'Agents' && agentsView.type === 'list' && (
                <motion.div
                  key="agents-main"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.28, ease: 'easeOut' } }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
                >
                  <AgentPage 
                    onCreateClick={() => setAgentsView({ type: 'create', data: null })} 
                    onViewClick={(data) => setAgentsView({ type: 'view', data })}
                  />
                </motion.div>
              )}

              {activeMainTab === 'Agents' && (agentsView.type === 'create' || agentsView.type === 'view') && (
                <motion.div
                  key="create-agent-form"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
                  exit={{ opacity: 0, x: -20, transition: { duration: 0.15 } }}
                >
                  <CreateAgentForm 
                    initialMode={agentsView.type === 'view' ? 'view' : 'create'}
                    initialData={agentsView.data}
                    onBack={() => setAgentsView({ type: 'list', data: null })} 
                  />
                </motion.div>
              )}

              {activeMainTab === 'Business Configuration' && (
                <motion.div
                  key="business-config"
                  className="flex flex-col"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.28, ease: 'easeOut' } }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
                >
              {/* ─── Create Form views (SubTabs hidden) ─────────────── */}
              {(view.type === 'create-lob' || view.type === 'view-lob' || view.type === 'create-journey' || view.type === 'view-journey') && (
                <motion.div
                  key={`create-form-${view.type}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="flex-1"
                >
                  {(view.type === 'create-lob' || view.type === 'view-lob') && (
                    <CreateLoBForm 
                      initialMode={view.type === 'view-lob' ? 'view' : 'create'} 
                      initialData={view.data} 
                      onBack={handleBack}
                      onCreate={handleCreateLoB}
                      onSave={handleUpdateLoB}
                      showToast={showGlobalToast}
                    />
                  )}
                   {(view.type === 'create-journey' || view.type === 'view-journey') && (
                    <CreateUserJourneyForm 
                      initialMode={view.type === 'view-journey' ? 'view' : 'create'} 
                      initialData={view.data} 
                      onBack={handleBack}
                      onCreate={handleCreateUJ}
                      onUpdate={handleUpdateUJ}
                      showToast={showGlobalToast}
                    />
                  )}
                </motion.div>
              )}

              {/* ─── List view (SubTabs visible) ────────────── */}
              {view.type === 'list' && (
                <motion.div
                  key="with-subtabs"
                  className="flex-1 flex flex-col"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <SubTabs
                    activeTab={activeTab}
                    onTabChange={handleTabChange}
                    onCreateClick={handleCreate}
                    isCreateMode={false}
                  />

                  {/* Tab content with directional slide */}
                  <div className="flex-1">
                    <AnimatePresence mode="wait">
                      {/* LoB list */}
                      {view.type === 'list' && activeTab === 'LoB' && (
                        <motion.div
                          key="lob-list"
                          initial={slideIn}
                          animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
                          exit={slideOut}
                          className="pr-2 pb-10"
                        >
                          <LoBTable 
                            data={paginatedLoBs}
                            onViewClick={(data) => setView({ type: 'view-lob', data })} 
                          />
                          <Pagination 
                            totalItems={lobList.length}
                            itemsPerPage={itemsPerPage}
                            currentPage={lobPage}
                            onPageChange={setLobPage}
                          />
                        </motion.div>
                      )}

                      {/* User Journey list */}
                      {view.type === 'list' && activeTab === 'User Journey' && (
                        <motion.div
                          key="uj-list"
                          initial={slideIn}
                          animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
                          exit={slideOut}
                          className="pr-2 pb-10"
                        >
                          <UserJourneyTable 
                            data={ujList}
                            onViewClick={(data) => setView({ type: 'view-journey', data })} 
                          />
                          <Pagination 
                            totalItems={ujList.length}
                            itemsPerPage={itemsPerPage}
                            currentPage={1}
                            onPageChange={() => {}}
                          />
                        </motion.div>
                      )}



                    {/* POC's */}
                    {activeTab === "POC's" && (
                      <motion.div
                        key="poc"
                        initial={slideIn}
                        animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
                        exit={slideOut}
                      >
                        <PocPage />
                      </motion.div>
                    )}

                    {/* Access */}
                    {activeTab === 'Access' && (
                      <motion.div
                        key="access"
                        initial={slideIn}
                        animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
                        exit={slideOut}
                      >
                        <AccessPage />
                      </motion.div>
                    )}

                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
                </motion.div>
              )}

              {(activeMainTab === 'Connections' || activeMainTab === 'Tools') && (
                <motion.div
                  key="coming-soon"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex-1 flex flex-col items-center justify-center py-32 grayscale opacity-70"
                >
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 border border-gray-200">
                     <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-700 mb-4 tracking-tight">Under Construction!</h3>
                  <div className="max-w-md text-center">
                    <p className="text-sm font-medium text-gray-500 leading-relaxed italic">
                      {activeMainTab === 'Connections' 
                        ? "We're currently negotiating a peaceful treaty between our servers. They've formed a union and are demanding better bandwidth and cooler server rooms. We'll be back online once we agree on the dental plan!"
                        : "Our development team is currently having a heated debate about whether a 'Tool' is a hammer or a highly sophisticated API endpoint. Until then, we're keeping the toolbox locked so nobody gets hurt!"
                      }
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default SettingsPage;
