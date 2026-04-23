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
import { motion, AnimatePresence } from 'framer-motion';

const tabOrder = ['LoB', 'User Journey', "POC's", 'Access'];

const getDirection = (from, to) =>
  tabOrder.indexOf(to) > tabOrder.indexOf(from) ? 1 : -1;

const SettingsPage = () => {
  const [activeMainTab, setActiveMainTab] = React.useState('Business Configuration');

  const [activeTab, setActiveTab] = React.useState('LoB');
  const [prevTab,   setPrevTab]   = React.useState('LoB');
  // view: 'list' | 'create-lob' | 'create-journey'
  const [view, setView] = React.useState('list');
  // agentsView: 'list' | 'create'
  const [agentsView, setAgentsView] = React.useState('list');

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setPrevTab(activeTab);
    setActiveTab(tab);
    setView('list');
  };

  const handleCreate = () => {
    if (activeTab === 'LoB')           setView('create-lob');
    if (activeTab === 'User Journey')  setView('create-journey');
  };

  const handleBack = () => setView('list');

  const dir      = getDirection(prevTab, activeTab);
  const slideIn  = { opacity: 0, x: dir * 40 };
  const slideOut = { opacity: 0, x: dir * -30 };

  // Whether to show the SubTabs bar (hidden only when creating a LoB)
  const showSubTabs = view !== 'create-lob';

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

              {activeMainTab === 'Agents' && agentsView === 'list' && (
                <motion.div
                  key="agents-main"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.28, ease: 'easeOut' } }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
                >
                  <AgentPage onCreateClick={() => setAgentsView('create')} />
                </motion.div>
              )}

              {activeMainTab === 'Agents' && agentsView === 'create' && (
                <motion.div
                  key="create-agent-form"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
                  exit={{ opacity: 0, x: -20, transition: { duration: 0.15 } }}
                >
                  <CreateAgentForm onBack={() => setAgentsView('list')} />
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
              {(view === 'create-lob' || view === 'create-journey') && (
                <motion.div
                  key={`create-form-${view}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="flex-1"
                >
                  {view === 'create-lob' && <CreateLoBForm onBack={handleBack} />}
                  {view === 'create-journey' && <CreateUserJourneyForm onBack={handleBack} />}
                </motion.div>
              )}

              {/* ─── List view (SubTabs visible) ────────────── */}
              {view === 'list' && (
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
                      {view === 'list' && activeTab === 'LoB' && (
                        <motion.div
                          key="lob-list"
                          initial={slideIn}
                          animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
                          exit={slideOut}
                          className="pr-2 pb-10"
                        >
                          <LoBTable />
                          <Pagination />
                        </motion.div>
                      )}

                      {/* User Journey list */}
                      {view === 'list' && activeTab === 'User Journey' && (
                        <motion.div
                          key="uj-list"
                          initial={slideIn}
                          animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
                          exit={slideOut}
                          className="pr-2 pb-10"
                        >
                          <UserJourneyTable />
                          <Pagination />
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
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default SettingsPage;
