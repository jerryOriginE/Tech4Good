// src/pages/Forbidden.jsx
import { Box, Typography, Button, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Forbidden = () => (
  <Paper
    sx={{
      height: '100vh',
      width: '100vw',
      background: 'radial-gradient(circle at top left, #000000 20%, #1a0000 100%)',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      overflow: 'hidden',
      position: 'relative',
      p: 4,
    }}
    elevation={0}
  >
    {/* Red glow background */}
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(circle at 50% 50%, rgba(255,82,82,0.18), transparent 70%)',
        animation: 'glow 6s infinite alternate',
        zIndex: 0,
      }}
    />

    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{ zIndex: 1 }}
    >
      <Typography
        variant="h2"
        sx={{
          fontWeight: 800,
          color: '#ff5252',
          textShadow: '0 0 30px rgba(255,82,82,0.7)',
          fontFamily: 'Orbitron, sans-serif',
          letterSpacing: 3,
          mb: 2,
        }}
      >
        403
      </Typography>

      <Typography
        variant="h5"
        sx={{
          mb: 1,
          color: '#ffb3b3',
          fontFamily: 'Orbitron, sans-serif',
        }}
      >
        Acceso denegado
      </Typography>

      <Typography
        variant="body1"
        sx={{
          mb: 4,
          opacity: 0.75,
        }}
      >
        No tienes permisos para estar aquí... como llegaste aquí?
      </Typography>

      <motion.div whileHover={{ scale: 1.05 }}>
        <Button
          variant="contained"
          component={Link}
          to="/"
          sx={{
            bgcolor: '#ff5252',
            color: '#000',
            fontWeight: 600,
            px: 3,
            py: 1.2,
            borderRadius: 2,
            '&:hover': {
              bgcolor: '#ff1744',
              boxShadow: '0 0 25px #ff5252',
            },
          }}
        >
          Volver al Inicio
        </Button>
      </motion.div>
    </motion.div>

    <style>{`
      @keyframes glow {
        from { opacity: 0.4; transform: scale(1); }
        to { opacity: 1; transform: scale(1.05); }
      }
    `}</style>
  </Paper>
);

export default Forbidden;
