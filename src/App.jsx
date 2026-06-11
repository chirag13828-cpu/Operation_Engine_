import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SettingsPage from './pages/SettingsPage';
import OrchestratePage from './pages/OrchestratePage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/orchestrate" element={<OrchestratePage />} />
        <Route path="/" element={<Navigate to="/settings" replace />} />
        {/* Placeholder routes for others */}
        <Route path="/dashboard" element={<div className="p-10">Dashboard Placeholder</div>} />
        <Route path="/tickets" element={<div className="p-10">Tickets Placeholder</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
