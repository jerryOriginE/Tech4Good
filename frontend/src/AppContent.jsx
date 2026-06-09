import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BackgroundLogo from './components/BackgroundLogo';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import ProtectedRoute from './components/ProtectedRoute';

import useServerHealth from './hooks/useServerHealth';
import { useServerStatus } from './context/ServerStatusContext';

// Lazy pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Forbidden = lazy(() => import('./pages/Forbidden'));
const NotFound = lazy(() => import('./pages/NotFound'));

const Showcase = lazy(() => import('./pages/Showcase'));
// <Navbar />
function AppContent() {
  useServerHealth();
  const { serverOnline, checked } = useServerStatus();

  if (!checked) return null; // or splash screen

  return (
    <>

      <Suspense
        fallback={
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100vh',
              background: 'rgba(0, 10, 25, 0.9)',
            }}
          >
            <CircularProgress sx={{ color: '#00BFFF' }} />
          </Box>
        }
      >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/showcase" element={<Showcase />} />
            <Route path="/forbidden" element={<Forbidden />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
      </Suspense>
    </>
  );
}

export default AppContent;
