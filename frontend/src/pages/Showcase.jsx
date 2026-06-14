import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from '@mui/material';
import {
  Activity,
  LayoutDashboard,
  LogOut,
  QrCode,
  RefreshCw,
  Settings2,
  UserRound,
} from 'lucide-react';
import { apiRequest } from '../services/api';

const navItems = [
  { label: 'Inicio', to: '/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Actividad', to: '/activity', icon: <Activity size={18} /> },
  { label: 'Perfil', to: '/profile', icon: <UserRound size={18} /> },
  { label: 'Ajustes', to: '/settings', icon: <Settings2 size={18} /> },
];

function formatDate(value) {
  if (!value) return 'Sin fecha';
  return new Date(value).toLocaleString('es-MX', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function statusLabel(status) {
  return String(status || 'success').toLowerCase();
}

export default function Showcase() {
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width:900px)');
  const [profile, setProfile] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');

    try {
      const [profileData, logsData] = await Promise.all([
        apiRequest('/auth/profile'),
        apiRequest('/logs'),
      ]);

      setProfile(profileData);
      setLogs(Array.isArray(logsData) ? logsData : []);
    } catch (err) {
      setError(err.message || 'No se pudo cargar el panel');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const metrics = useMemo(() => {
    const total = logs.length;
    const todayKey = new Date().toDateString();
    const today = logs.filter((log) => new Date(log.timestamp).toDateString() === todayKey).length;
    const successful = logs.filter((log) => statusLabel(log.status) !== 'error').length;
    const successRate = total ? Math.round((successful / total) * 100) : 0;

    return { total, today, successful, successRate };
  }, [logs]);

  const displayName = profile?.username || localStorage.getItem('username') || 'usuario';
  const role = profile?.role || localStorage.getItem('role') || 'member';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.removeItem('id');
    window.dispatchEvent(new Event('userUpdated'));
    navigate('/login');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, rgba(147,167,101,0.28), transparent 34%), linear-gradient(180deg, #eef5e6 0%, #f8fbf1 50%, #edf5e4 100%)',
        color: '#32412a',
        pb: isMobile ? 10 : 4,
      }}
    >
      <Container maxWidth="xl" sx={{ pt: { xs: 2, md: 4 }, pb: 4 }}>
        <Stack spacing={2.5}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 4,
              p: { xs: 2, md: 3 },
              background: 'rgba(255,255,255,0.8)',
              border: '1px solid rgba(122,146,82,0.16)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              justifyContent="space-between"
            >
              <Box>
                <Typography variant="body2" sx={{ color: '#7a9252', fontWeight: 700, letterSpacing: 2 }}>
                  PANEL PRINCIPAL
                </Typography>
                <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 800, color: '#32412a' }}>
                  Hola, {displayName}
                </Typography>
                <Typography sx={{ color: '#6d7d60', mt: 0.5 }}>
                  {profile?.email || 'Sin correo registrado'} · nivel {role}
                </Typography>
              </Box>

              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip
                  label={`${metrics.today} hoy`}
                  sx={{ background: 'rgba(122,146,82,0.12)', color: '#4f6d2b', fontWeight: 700 }}
                />
                <Button
                  onClick={loadDashboard}
                  startIcon={<RefreshCw size={16} />}
                  variant="outlined"
                  sx={{ borderColor: 'rgba(122,146,82,0.3)', color: '#4f6d2b' }}
                >
                  Actualizar
                </Button>
                <Button
                  onClick={handleLogout}
                  startIcon={<LogOut size={16} />}
                  variant="contained"
                  sx={{ background: '#5c7f2a', '&:hover': { background: '#4f6d24' } }}
                >
                  Salir
                </Button>
              </Stack>
            </Stack>
          </Paper>

          {loading ? (
            <Paper
              elevation={0}
              sx={{
                minHeight: 320,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 4,
                background: 'rgba(255,255,255,0.78)',
              }}
            >
              <CircularProgress sx={{ color: '#5c7f2a' }} />
            </Paper>
          ) : error ? (
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(255,255,255,0.82)',
                border: '1px solid rgba(92,127,42,0.18)',
              }}
            >
              <Typography sx={{ fontWeight: 700, color: '#5b5b40' }}>{error}</Typography>
              <Typography sx={{ color: '#77836b', mt: 1 }}>
                Si el token expiró, vuelve a iniciar sesión.
              </Typography>
              <Button sx={{ mt: 2 }} variant="contained" onClick={loadDashboard}>
                Reintentar
              </Button>
            </Paper>
          ) : (
            <Stack spacing={2.5}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
                  gap: 2.5,
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: 4,
                    p: 3,
                    background: 'rgba(255,255,255,0.88)',
                    border: '1px solid rgba(122,146,82,0.14)',
                  }}
                >
                  <Stack spacing={2}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box>
                        <Typography variant="caption" sx={{ letterSpacing: 2, color: '#7a9252', fontWeight: 800 }}>
                          ACTIVIDAD GENERAL
                        </Typography>
                        <Typography variant="h3" sx={{ fontWeight: 900, color: '#32412a', mt: 1 }}>
                          {metrics.total}
                        </Typography>
                        <Typography sx={{ color: '#77836b' }}>entradas registradas en el sistema</Typography>
                      </Box>

                      <Avatar sx={{ bgcolor: 'rgba(122,146,82,0.12)', color: '#4f6d2b', width: 56, height: 56 }}>
                        <Activity size={28} />
                      </Avatar>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(122,146,82,0.12)' }} />

                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
                        gap: 1.25,
                      }}
                    >
                      {[
                        { label: 'Hoy', value: metrics.today, tone: '#7a9252' },
                        { label: 'Correctas', value: metrics.successful, tone: '#4f6d2b' },
                        { label: 'Tasa', value: `${metrics.successRate}%`, tone: '#6f8e3b' },
                        { label: 'Rol', value: role, tone: '#7a9252' },
                      ].map((item) => (
                        <Box
                          key={item.label}
                          sx={{
                            borderRadius: 3,
                            background: 'linear-gradient(180deg, rgba(92,127,42,0.08), rgba(255,255,255,0.2))',
                            p: 1.5,
                            border: '1px solid rgba(122,146,82,0.12)',
                          }}
                        >
                          <Typography sx={{ fontSize: 12, color: '#7a9252', fontWeight: 800 }}>
                            {item.label}
                          </Typography>
                          <Typography sx={{ fontSize: 24, fontWeight: 900, color: item.tone, lineHeight: 1.1 }}>
                            {item.value}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Stack>
                </Paper>

                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: 4,
                    p: 3,
                    background: 'rgba(255,255,255,0.88)',
                    border: '1px solid rgba(122,146,82,0.14)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography variant="caption" sx={{ letterSpacing: 2, color: '#7a9252', fontWeight: 800 }}>
                      CÓDIGO QR
                    </Typography>
                    <Box
                      sx={{
                        mt: 2,
                        height: 180,
                        borderRadius: 4,
                        background: 'linear-gradient(180deg, #f7fbf0, #edf5e4)',
                        display: 'grid',
                        placeItems: 'center',
                        border: '1px solid rgba(92,127,42,0.14)',
                      }}
                    >
                      <QrCode size={96} color="#4f6d2b" strokeWidth={1.7} />
                    </Box>
                  </Box>

                  <Stack spacing={0.75}>
                    <Typography sx={{ fontWeight: 800, color: '#32412a' }}>Código de identificación</Typography>
                    <Typography sx={{ color: '#6d7d60' }}>
                      Usuario #{profile?.id || localStorage.getItem('id') || '---'} listo para escaneo.
                    </Typography>
                  </Stack>
                </Paper>
              </Box>

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', lg: '1.2fr 0.8fr' },
                  gap: 2.5,
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: 4,
                    p: 3,
                    background: 'rgba(255,255,255,0.88)',
                    border: '1px solid rgba(122,146,82,0.14)',
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Box>
                      <Typography variant="caption" sx={{ letterSpacing: 2, color: '#7a9252', fontWeight: 800 }}>
                        HISTORIAL RECIENTE
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 800, color: '#32412a' }}>
                        Últimas actividades
                      </Typography>
                    </Box>
                    <Chip label={`${logs.length} eventos`} sx={{ background: 'rgba(92,127,42,0.12)', color: '#4f6d2b' }} />
                  </Stack>

                  <Stack spacing={1.5}>
                    {logs.slice(0, 5).map((log) => (
                      <Box
                        key={log.id}
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: 'auto 1fr auto',
                          gap: 1.5,
                          alignItems: 'center',
                          p: 1.5,
                          borderRadius: 3,
                          background: 'linear-gradient(180deg, rgba(122,146,82,0.05), rgba(255,255,255,0.4))',
                          border: '1px solid rgba(122,146,82,0.1)',
                        }}
                      >
                        <Avatar sx={{ width: 42, height: 42, bgcolor: 'rgba(92,127,42,0.12)', color: '#4f6d2b' }}>
                          <LayoutDashboard size={18} />
                        </Avatar>

                        <Box>
                          <Typography sx={{ fontWeight: 700, color: '#32412a' }}>
                            {log.action}
                            {log.item ? ` · ${log.item}` : ''}
                          </Typography>
                          <Typography sx={{ color: '#6d7d60', fontSize: 14 }}>
                            {log.details || 'Sin detalles adicionales'}
                          </Typography>
                          <Typography sx={{ color: '#8a967d', fontSize: 12, mt: 0.25 }}>
                            {formatDate(log.timestamp)}
                          </Typography>
                        </Box>

                        <Chip
                          label={statusLabel(log.status)}
                          sx={{
                            textTransform: 'capitalize',
                            background:
                              statusLabel(log.status) === 'error'
                                ? 'rgba(151, 52, 52, 0.12)'
                                : 'rgba(92,127,42,0.12)',
                            color: statusLabel(log.status) === 'error' ? '#8a3e3e' : '#4f6d2b',
                            fontWeight: 700,
                          }}
                        />
                      </Box>
                    ))}

                    {logs.length === 0 && (
                      <Typography sx={{ color: '#6d7d60' }}>
                        Todavía no hay registros para mostrar.
                      </Typography>
                    )}
                  </Stack>
                </Paper>

                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: 4,
                    p: 3,
                    background: 'rgba(255,255,255,0.88)',
                    border: '1px solid rgba(122,146,82,0.14)',
                  }}
                >
                  <Typography variant="caption" sx={{ letterSpacing: 2, color: '#7a9252', fontWeight: 800 }}>
                    ACCIONES RÁPIDAS
                  </Typography>

                  <Stack spacing={1.25} sx={{ mt: 2 }}>
                    {navItems.map((item) => (
                      <Button
                        key={item.to}
                        component={Link}
                        to={item.to}
                        startIcon={item.icon}
                        variant="outlined"
                        sx={{
                          justifyContent: 'flex-start',
                          borderColor: 'rgba(122,146,82,0.18)',
                          color: '#4f6d2b',
                          py: 1.1,
                        }}
                      >
                        {item.label}
                      </Button>
                    ))}
                  </Stack>

                  <Divider sx={{ my: 2, borderColor: 'rgba(122,146,82,0.12)' }} />

                  <Typography sx={{ color: '#6d7d60' }}>
                    {isMobile
                      ? 'La navegación principal se mantiene aquí abajo para uso con una mano.'
                      : 'Diseño pensado para uso móvil primero, con controles grandes y lectura rápida.'}
                  </Typography>
                </Paper>
              </Box>
            </Stack>
          )}
        </Stack>
      </Container>

      {isMobile && !loading && !error && (
        <Box
          sx={{
            position: 'fixed',
            left: 12,
            right: 12,
            bottom: 12,
            zIndex: 20,
          }}
        >
          <Paper
            elevation={8}
            sx={{
              borderRadius: 999,
              px: 1,
              py: 0.75,
              background: 'rgba(247,251,240,0.98)',
              border: '1px solid rgba(92,127,42,0.14)',
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              {navItems.map((item) => (
                <Button
                  key={item.to}
                  component={Link}
                  to={item.to}
                  sx={{
                    minWidth: 0,
                    flex: 1,
                    py: 1,
                    color: '#4f6d2b',
                    borderRadius: 999,
                  }}
                >
                  <Stack spacing={0.2} alignItems="center">
                    {item.icon}
                    <Typography sx={{ fontSize: 11, fontWeight: 700 }}>{item.label}</Typography>
                  </Stack>
                </Button>
              ))}
            </Stack>
          </Paper>
        </Box>
      )}
    </Box>
  );
}