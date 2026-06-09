import { Container, Typography, Button, Box, Paper, Card, CardContent, useMediaQuery } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import API_BASE_URL from '../config';

/* Rotating capability lines */
const capabilities = [
  'Controla inventario',
  'Asigna tareas al equipo',
  'Escanea instancias con QR',
  'Coordina miembros y roles',
  'Informacion sobre nuestro robot',
  'Gestion de maquinas',
  'Sistema BALAM en tiempo real',
];

/* ===============================
   BALAM SYSTEM BRIEFING CONFIG
================================ */
const IMPORTANT_DATES = [
  {
    id: 'competition',
    label: 'Regional Laguna',
    date: '2026-03-25',
  },
  {
    id: 'week_1',
    label: 'Inicio Temporada 2026 - Semana 1',
    date: '2026-03-03',
  }
];

/* ===============================
   SYSTEM BRIEFING COMPONENT
================================ */
function daysUntilLocal(dateString) {
  const today = new Date();
  const todayLocalMidnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const [y, m, d] = dateString.split('-').map(Number);
  const targetLocalMidnight = new Date(y, m - 1, d);

  return Math.round(
    (targetLocalMidnight - todayLocalMidnight) /
      (1000 * 60 * 60 * 24)
  );
}

/* ===========================
   COMPONENT
   =========================== */
function BalamSystemBriefing() {
  const isMobile = useMediaQuery('(max-width:768px)');
  const [open, setOpen] = useState(false);

  const { nextEvent, upcoming } = useMemo(() => {
    const events = IMPORTANT_DATES
      .map(e => ({
        ...e,
        daysLeft: daysUntilLocal(e.date),
      }))
      .filter(e => e.daysLeft >= 0)
      .sort((a, b) => a.daysLeft - b.daysLeft);

    return {
      nextEvent: events[0],
      upcoming: events.slice(1),
    };
  }, []);

  if (!nextEvent) return null;

  /* ===========================
     📱 MOBILE VERSION
     =========================== */
  if (isMobile) {
    return (
      <>
        {/* Collapsed bar */}
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 12,
          }}
        >
          <Paper
            onClick={() => setOpen(true)}
            sx={{
              px: 2,
              py: 1.2,
              background: 'rgba(0,15,30,0.95)',
              borderTop: '1px solid rgba(0,191,255,0.35)',
              color: '#a8cfff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: 'Orbitron, sans-serif',
            }}
          >
            <span>
              NEXT: <strong>{nextEvent.label}</strong>
            </span>
            <strong>{nextEvent.daysLeft} DÍAS ⌃</strong>
          </Paper>
        </motion.div>

        {/* Expanded sheet */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.4 }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 20,
                background: 'rgba(0,0,0,0.65)',
              }}
              onClick={() => setOpen(false)}
            >
              <Paper
                onClick={(e) => e.stopPropagation()}
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: 3,
                  borderRadius: '20px 20px 0 0',
                  background: 'rgba(0,15,30,0.95)',
                  borderTop: '1px solid rgba(0,191,255,0.35)',
                  color: '#a8cfff',
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ letterSpacing: 2, color: '#00BFFF' }}
                >
                  BALAM SYSTEM BRIEFING
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ mt: 1, fontWeight: 800, color: '#00e5ff', textShadow: '0 0 10px rgba(0,229,255,0.6)'}}
                >
                  {nextEvent.label}
                </Typography>

                <Typography
                  variant="h3"
                  sx={{ fontWeight: 900, color: '#fff', mb: 2 }}
                >
                  {nextEvent.daysLeft} DÍAS
                </Typography>

                {upcoming.length > 0 && (
                  <>
                    <Typography variant="caption" sx={{ opacity: 0.7 }}>
                      UPCOMING
                    </Typography>

                    {upcoming.map(e => (
                      <Box
                        key={e.id}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          mt: 1,
                          fontSize: '0.9rem',
                        }}
                      >
                        <span>{e.label}</span>
                        <span>{e.daysLeft}d</span>
                      </Box>
                    ))}
                  </>
                )}
              </Paper>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }

  /* ===========================
     🖥️ DESKTOP VERSION
     =========================== */
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24, // Moved to the left bottom corner
        zIndex: 10,
        width: 340,
      }}
    >
      <Paper
        sx={{
          p: 2.5,
          borderRadius: 3,
          background: 'rgba(0,15,30,0.92)',
          border: '1px solid rgba(0,191,255,0.35)',
          boxShadow: '0 0 25px rgba(0,191,255,0.3)',
          backdropFilter: 'blur(10px)',
          color: '#a8cfff',
          fontFamily: 'Orbitron, sans-serif',
        }}
      >
        <Typography variant="caption" sx={{ letterSpacing: 2, color: '#00BFFF' }}>
          BALAM SYSTEM BRIEFING
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mt: 1,
            color: '#00e5ff',
            textShadow: '0 0 10px rgba(0,229,255,0.6)',
            fontWeight: 'bold',
          }}
        >
          {nextEvent.label}
        </Typography>

        <Typography variant="h3" sx={{ fontWeight: 900, color: '#00e5ff' }}>
          {nextEvent.daysLeft} DÍAS
        </Typography>

        {/* Upcoming events */}
        {upcoming.length > 0 && (
          <Box sx={{ mt: 1 }}>
            {upcoming.map((e) => (
              <Box
                key={e.id}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.85rem',
                  opacity: 0.85, // Slightly less opacity for better contrast
                  color: '#66ccff', // Light blue text for upcoming events
                }}
              >
                <span>{e.label}</span>
                <span>{e.daysLeft}d</span>
              </Box>
            ))}
          </Box>
        )}
      </Paper>
    </motion.div>
  );
}

const LandingPage = () => {
  const [stats, setStats] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setRole] = useState(null);
  const [capIndex, setCapIndex] = useState(0);

  /* Rotate capability text */
  useEffect(() => {
    const interval = setInterval(() => {
      setCapIndex((prev) => (prev + 1) % capabilities.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  /* Load stats */
  useEffect(() => {
    fetch(`${API_BASE_URL}/stats`)
      .then(res => res.json())
      .then(setStats)
      .catch(() => setStats(null));
  }, []);

  /* Auth check */
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role');
    setRole(storedRole);

    if (!token) {
      setIsLoggedIn(false);
      return;
    }

    fetch(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(() => setIsLoggedIn(true))
      .catch(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setIsLoggedIn(false);
      });
  }, []);

  /* CTA logic */
  const getActionButton = () => {
    if (!isLoggedIn || !userRole) {
      return {
        label: 'Iniciar Sesión',
        to: '/login',
        color: '#00BFFF',
        hoverBg: 'rgba(0,191,255,0.1)',
        hoverShadow: '0 0 20px #00BFFF',
      };
    }

    if (userRole === 'admin' || userRole === 'mentor') {
      return {
        label: 'Ir al Panel Admin',
        to: '/admin',
        color: '#00FFAA',
        hoverBg: 'rgba(0,255,170,0.1)',
        hoverShadow: '0 0 20px #00FFAA',
      };
    }

    return {
      label: 'Ir al Kaban',
      to: '/kaban',
      color: '#FFD700',
      hoverBg: 'rgba(255,215,0,0.1)',
      hoverShadow: '0 0 20px #FFD700',
    };
  };

  const action = getActionButton();

  return (
    <Paper
      sx={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at center, #000000 20%, #00111f 100%)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        p: 4,
        overflow: 'hidden',
        position: 'relative',
      }}
      elevation={0}
    >

      {/* Ambient glow */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(circle at 70% 30%, rgba(0,191,255,0.08), transparent 70%),
            radial-gradient(circle at 30% 70%, rgba(0,255,170,0.05), transparent 80%)
          `,
          animation: 'glow 6s ease-in-out infinite alternate',
          zIndex: 0,
        }}
      />

      <Container sx={{ position: 'relative', zIndex: 2, maxWidth: 900 }}>
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              color: '#00BFFF',
              textShadow: '0 0 25px rgba(0,191,255,0.7)',
              letterSpacing: 2,
              fontFamily: 'Orbitron, sans-serif',
              mb: 1,
            }}
          >
            BALAM 3527
          </Typography>

          {/* Rotating capability text */}
          <Box sx={{ height: 40, overflow: 'hidden', mb: 2 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={capIndex}
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                transition={{ duration: 0.6 }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    color: '#a8cfff',
                    fontFamily: 'Orbitron, sans-serif',
                    letterSpacing: 1,
                  }}
                >
                  {capabilities[capIndex]}
                </Typography>
              </motion.div>
            </AnimatePresence>
          </Box>

          <Typography
            variant="caption"
            sx={{
              color: '#00BFFF',
              fontFamily: 'Orbitron, monospace',
              letterSpacing: 3, 
              fontWeight: 'bold',
              textShadow: '0 0 10px rgba(0,191,255,0.8)',
              display: 'inline-block',
              mb: 4,
              position: 'relative',
              zIndex: 2,
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              padding: '5px 10px',
              borderRadius: 2,
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: 0, 
                left: '50%',
                transform: 'translateX(-50%)',
                width: '50%',
                height: '2px', 
                backgroundColor: '#00BFFF',
                borderRadius: 2,
              },
            }}
          >
            SISTEMA BALAM — OPERATIVO
          </Typography>


          {/* CTA buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="contained"
                component={Link}
                to="/dashboard"
                sx={{
                  bgcolor: '#00BFFF',
                  color: '#000',
                  fontWeight: 600,
                  px: 3,
                  py: 1.2,
                  borderRadius: 2,
                  '&:hover': {
                    bgcolor: '#00A2E8',
                    boxShadow: '0 0 25px #00BFFF',
                  },
                }}
              >
                Ver Inventario
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="outlined"
                component={Link}
                to={action.to}
                sx={{
                  color: action.color,
                  borderColor: action.color,
                  fontWeight: 600,
                  px: 3,
                  py: 1.2,
                  borderRadius: 2,
                  '&:hover': {
                    bgcolor: action.hoverBg,
                    boxShadow: action.hoverShadow,
                  },
                }}
              >
                {action.label}
              </Button>
            </motion.div>
          </Box>
        </motion.div>

        {/* Stats */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            style={{
              marginTop: 70,
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 25,
              fontFamily: 'Orbitron, sans-serif',
              color: '#a8cfff',
            }}
          >
            {/* <span>📦 Items: {stats.totalItems}</span> */}
            {/* <span>🔢 Cantidad: {stats.totalQuantity}</span> */}
            {/* <span>📂 Instancias: {stats.totalInstances}</span> */}
            {/* <span>👤 Usuarios: {stats.totalUsers}</span> */}
          </motion.div>
        )}

        {/* About card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          style={{ marginTop: 80 }}
        >
          <Box component={Link} to="/about" sx={{ textDecoration: 'none' }}>
            <Card
              sx={{
                background: 'rgba(0, 26, 51, 0.6)',
                border: '1px solid rgba(0,191,255,0.2)',
                color: '#a8cfff',
                p: 2,
                borderRadius: 3,
                maxWidth: 600,
                mx: 'auto',
                boxShadow: '0 0 20px rgba(0,191,255,0.3)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.03)',
                  boxShadow: '0 0 35px rgba(0,191,255,0.5)',
                  borderColor: '#00BFFF',
                },
              }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#00BFFF',
                    fontFamily: 'Orbitron, sans-serif',
                    mb: 1,
                  }}
                >
                  Sobre Nosotros →
                </Typography>
                <Typography variant="body2">
                  FRC 3527 BALAM es un equipo mexicano de robótica que combina creatividad, ingeniería y trabajo en equipo para construir robots competitivos. Nuestra misión es inspirar a nuevas generaciones a través de la tecnología.
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </motion.div>
      </Container>
      <BalamSystemBriefing />

      <style>{`
        @keyframes glow {
          from { opacity: 0.5; transform: scale(1); }
          to { opacity: 1; transform: scale(1.03); }
        }
      `}</style>
    </Paper>
  );
};

export default LandingPage;
