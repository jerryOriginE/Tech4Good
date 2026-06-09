import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ServerStatusProvider } from './context/ServerStatusContext';
import AppContent from './AppContent';

function App() {
  return (
    <Router>
      <ServerStatusProvider>
        <AppContent />
      </ServerStatusProvider>
    </Router>
  );
}

export default App;
