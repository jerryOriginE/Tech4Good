import { Box, Typography, Button, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

const Forbidden = () => (
  <Paper
    sx={{
      minHeight: '100vh',
      width: '100%',
      background:
        'radial-gradient(circle at top left, rgba(182, 222, 127, 0.24) 0%, rgba(243, 248, 235, 0.98) 36%, #edf5e4 100%)',
      color: '#32412a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      overflow: 'hidden',
      position: 'relative',
      p: 3,
    }}
    elevation={0}
  >
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(circle at 50% 40%, rgba(92,127,42,0.12), transparent 60%)',
        animation: 'floatGlow 7s ease-in-out infinite alternate',
      }}
    />

    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ zIndex: 1, width: '100%', maxWidth: 460 }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: 5,
          background: 'rgba(255,255,255,0.9)',
          border: '1px solid rgba(122,146,82,0.14)',
          boxShadow: '0 18px 50px rgba(91, 116, 49, 0.12)',
        }}
      >
        <ShieldAlert size={72} color="#5c7f2a" strokeWidth={1.7} />

        <Typography
          variant="h2"
          sx={{
            fontWeight: 900,
            color: '#5c7f2a',
            letterSpacing: 2,
            mt: 2,
          }}
        >
          403
        </Typography>

        <Typography
          variant="h5"
          sx={{
            mt: 1,
            mb: 1,
            color: '#314028',
            fontWeight: 800,
          }}
        >
          Acceso denegado
        </Typography>

        <Typography sx={{ mb: 3, color: '#6d7d60' }}>
          No tienes permisos para abrir esta sección. Vuelve al inicio o entra al panel si tienes acceso.
        </Typography>

        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
          <Button
            variant="contained"
            component={Link}
            to="/"
            sx={{
              bgcolor: '#5c7f2a',
              color: '#fff',
              fontWeight: 800,
              px: 3,
              py: 1.2,
              borderRadius: 999,
              '&:hover': {
                bgcolor: '#4f6d24',
                boxShadow: '0 14px 30px rgba(92,127,42,0.22)',
              },
            }}
          >
            Volver al inicio
          </Button>
        </motion.div>
      </Paper>
    </motion.div>

    <style>{`
      @keyframes floatGlow {
        from { opacity: 0.5; transform: scale(1); }
        to { opacity: 1; transform: scale(1.03); }
      }
    `}</style>
  </Paper>
);

export default Forbidden;