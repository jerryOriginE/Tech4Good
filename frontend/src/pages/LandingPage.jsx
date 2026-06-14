import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  QrCode,
  Sparkles,
  ShieldCheck,
  BarChart3,
} from 'lucide-react';
import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from '@mui/material';
import API_BASE_URL from '../config';

const capabilities = [
  'Sistema ARS en tiempo real',
  'Ayudando al medio ambiente',
];

const highlights = [
  {
    title: 'Navegación móvil primero',
    text: 'Acceso rápido con botones grandes, bloques apilados y lectura clara en pantallas pequeñas.',
    icon: <Sparkles size={20} />,
  },
  {
    title: 'Conexión real al backend',
    text: 'El estado del servidor y las estadísticas se leen desde la API, no desde contenido fijo.',
    icon: <ShieldCheck size={20} />,
  },
  {
    title: 'Panel operativo',
    text: 'Desde aquí entras al panel, actividad, perfil y ajustes sin saltos entre estilos distintos.',
    icon: <BarChart3 size={20} />,
  },
];

function daysUntilLocal(dateString) {
  const today = new Date();
  const todayLocalMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const [y, m, d] = dateString.split('-').map(Number);
  const targetLocalMidnight = new Date(y, m - 1, d);
  return Math.round((targetLocalMidnight - todayLocalMidnight) / (1000 * 60 * 60 * 24));
}

export default function LandingPage() {
  const isMobile = useMediaQuery('(max-width:768px)');
  const [stats, setStats] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [capIndex, setCapIndex] = useState(0);

  const nextEvent = useMemo(() => {
    const events = [
      { id: 'competition', label: 'Regional Laguna', date: '2026-03-25' },
      { id: 'week_1', label: 'Inicio Temporada 2026', date: '2026-03-03' },
    ]
      .map((event) => ({ ...event, daysLeft: daysUntilLocal(event.date) }))
      .filter((event) => event.daysLeft >= 0)
      .sort((a, b) => a.daysLeft - b.daysLeft);

    return events[0] || null;
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCapIndex((prev) => (prev + 1) % capabilities.length);
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/stats`);
        if (!res.ok) throw new Error('stats unavailable');
        const data = await res.json();
        setStats(data);
      } catch {
        setStats(null);
      }
    };

    loadStats();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role');
    setUserRole(storedRole);

    if (!token) {
      setIsLoggedIn(false);
      return;
    }

    const loadProfile = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('profile unavailable');
        await res.json();
        setIsLoggedIn(true);
      } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setIsLoggedIn(false);
      }
    };

    loadProfile();
  }, []);

  const action = !isLoggedIn || !userRole
    ? { label: 'Iniciar sesión', to: '/login' }
    : { label: 'Abrir panel', to: '/dashboard' };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top, rgba(182, 222, 127, 0.35) 0%, rgba(243, 248, 235, 0.95) 30%, #eef5e6 60%, #edf5e4 100%)',
        color: '#32412a',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
        <Stack spacing={3}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, md: 3 },
              borderRadius: 4,
              background: 'rgba(255,255,255,0.76)',
              border: '1px solid rgba(122,146,82,0.14)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }}>
              <Box>
                <Chip
                  icon={<CheckCircle2 size={14} />}
                  label={stats ? 'Servidor en línea' : 'Conexión verificándose'}
                  sx={{
                    mb: 1.5,
                    background: 'rgba(122,146,82,0.12)',
                    color: '#4f6d2b',
                    fontWeight: 700,
                  }}
                />
                <Typography variant="h3" sx={{ fontWeight: 900, lineHeight: 0.98, letterSpacing: -1, color: '#314028' }}>
                  ARS
                </Typography>
                <Typography sx={{ mt: 1, color: '#6d7d60', maxWidth: 560 }}>
                  Panel ecológico y operativo para administrar actividades, escaneo QR, usuarios y recursos desde una experiencia móvil primero.
                </Typography>
              </Box>

              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Button component={Link} to={action.to} variant="contained" endIcon={<ArrowRight size={16} />} sx={{ background: '#5c7f2a', '&:hover': { background: '#4f6d24' } }}>
                  {action.label}
                </Button>
                <Button component={Link} to="/register" variant="outlined" sx={{ borderColor: 'rgba(92,127,42,0.28)', color: '#4f6d2b' }}>
                  Crear cuenta
                </Button>
              </Stack>
            </Stack>
          </Paper>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' },
              gap: 2.5,
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                borderRadius: 5,
                background: 'rgba(255,255,255,0.84)',
                border: '1px solid rgba(122,146,82,0.14)',
              }}
            >
              <Stack spacing={2.25}>
                <Typography variant="overline" sx={{ color: '#7a9252', letterSpacing: 3, fontWeight: 800 }}>
                  CAPACIDAD ACTIVA
                </Typography>

                <Box sx={{ minHeight: 78, display: 'flex', alignItems: 'center' }}>
                  <motion.div
                    key={capIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45 }}
                    style={{ width: '100%' }}
                  >
                    <Typography variant="h4" sx={{ fontWeight: 900, color: '#314028' }}>
                      {capabilities[capIndex]}
                    </Typography>
                  </motion.div>
                </Box>

                <Stack spacing={1.5}>
                  {highlights.map((item) => (
                    <Paper
                      key={item.title}
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 3,
                        background: 'linear-gradient(180deg, rgba(247,251,240,0.95), rgba(233,242,216,0.85))',
                        border: '1px solid rgba(122,146,82,0.12)',
                      }}
                    >
                      <Stack direction="row" spacing={1.5} alignItems="flex-start">
                        <Box sx={{ color: '#4f6d2b', mt: 0.25 }}>{item.icon}</Box>
                        <Box>
                          <Typography sx={{ fontWeight: 800, color: '#314028' }}>{item.title}</Typography>
                          <Typography sx={{ mt: 0.5, color: '#6d7d60' }}>{item.text}</Typography>
                        </Box>
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </Stack>
            </Paper>

            <Stack spacing={2.5}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 5,
                  background: 'rgba(255,255,255,0.84)',
                  border: '1px solid rgba(122,146,82,0.14)',
                }}
              >
                <Typography variant="overline" sx={{ color: '#7a9252', letterSpacing: 3, fontWeight: 800 }}>
                  PRÓXIMO EVENTO
                </Typography>
                <Typography variant="h5" sx={{ mt: 1, fontWeight: 900, color: '#314028' }}>
                  {nextEvent ? nextEvent.label : 'Sin eventos próximos'}
                </Typography>
                <Typography sx={{ mt: 0.5, color: '#6d7d60' }}>
                  {nextEvent ? `${nextEvent.daysLeft} días restantes` : 'Añade eventos para mostrar el conteo aquí.'}
                </Typography>

                <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                  <Chip label="Escaneo QR" icon={<QrCode size={14} />} sx={{ background: 'rgba(122,146,82,0.12)', color: '#4f6d2b', fontWeight: 700 }} />
                  <Chip label="Monitoreo" icon={<ShieldCheck size={14} />} sx={{ background: 'rgba(122,146,82,0.12)', color: '#4f6d2b', fontWeight: 700 }} />
                </Stack>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 5,
                  background: 'rgba(255,255,255,0.84)',
                  border: '1px solid rgba(122,146,82,0.14)',
                }}
              >
                <Typography variant="overline" sx={{ color: '#7a9252', letterSpacing: 3, fontWeight: 800 }}>
                  ESTADO DEL SISTEMA
                </Typography>
                <Stack spacing={1.25} sx={{ mt: 1.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                    <Typography sx={{ color: '#6d7d60' }}>Usuarios</Typography>
                    <Typography sx={{ fontWeight: 800 }}>{stats?.users ?? '—'}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                    <Typography sx={{ color: '#6d7d60' }}>Registros</Typography>
                    <Typography sx={{ fontWeight: 800 }}>{stats?.logs ?? '—'}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                    <Typography sx={{ color: '#6d7d60' }}>Última actividad</Typography>
                    <Typography sx={{ fontWeight: 800, textAlign: 'right' }}>{stats?.lastActivity ? new Date(stats.lastActivity).toLocaleDateString('es-MX') : '—'}</Typography>
                  </Box>
                </Stack>
              </Paper>
            </Stack>
          </Box>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 5,
              background: 'rgba(255,255,255,0.84)',
              border: '1px solid rgba(122,146,82,0.14)',
            }}
          >
            <Typography variant="overline" sx={{ color: '#7a9252', letterSpacing: 3, fontWeight: 800 }}>
              ACCESO RÁPIDO
            </Typography>

            <Box
              sx={{
                mt: 2,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                gap: 1.5,
              }}
            >
              {[
                { label: 'Ir al panel', to: '/dashboard' },
                { label: 'Crear cuenta', to: '/register' },
              ].map((item) => (
                <Button
                  key={item.to}
                  component={Link}
                  to={item.to}
                  variant="outlined"
                  endIcon={<ChevronRight size={16} />}
                  sx={{
                    justifyContent: 'space-between',
                    borderColor: 'rgba(92,127,42,0.2)',
                    color: '#4f6d2b',
                    py: 1.35,
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          </Paper>

          {isMobile && (
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 4,
                background: 'rgba(255,255,255,0.84)',
                border: '1px solid rgba(122,146,82,0.14)',
              }}
            >
              <Typography sx={{ color: '#6d7d60', fontSize: 14 }}>
                Diseñado para uso con una sola mano. Las acciones principales están arriba y el acceso al panel queda visible sin desplazarte demasiado.
              </Typography>
            </Paper>
          )}
        </Stack>
      </Container>
    </Box>
  );
}