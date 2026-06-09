// src/Root.js
import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#000814',
      paper: '#001122',
    },
    text: {
      primary: '#ffffff',
    },
  },
});

function Root() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div
        style={{
          background: '#000814',
          minHeight: '100vh',
          overflow: 'hidden',
        }}
      >
        <App />
      </div>
    </ThemeProvider>
  );
}

export default Root;
