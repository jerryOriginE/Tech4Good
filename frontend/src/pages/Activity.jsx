import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { apiRequest } from '../services/api';

function formatDate(value) {
  if (!value) return 'Sin fecha';
  return new Date(value).toLocaleString('es-MX', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function statusColor(status) {
  return String(status || 'success').toLowerCase() === 'error' ? '#8a3e3e' : '#4f6d2b';
}

export default function ActivityPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadLogs = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await apiRequest('/logs');
      setLogs(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'No se pudo cargar la actividad');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const summary = useMemo(() => {
    const total = logs.length;
    const success = logs.filter((log) => String(log.status || 'success').toLowerCase() !== 'error').length;
    return {
      total,
      success,
      errorCount: total - success,
    };
  }, [logs]);

  return (
    <Box sx={{ minHeight: '100vh', background: '#f3f8eb', color: '#32412a', py: 3 }}>
      <Container maxWidth="md">
        <Stack spacing={2.5}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="body2" sx={{ color: '#7a9252', fontWeight: 800, letterSpacing: 2 }}>
                ACTIVIDAD
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 900 }}>
                Registro de eventos
              </Typography>
            </Box>

            <Stack direction="row" spacing={1}>
              <Button component={Link} to="/dashboard" startIcon={<ArrowLeft size={16} />} variant="outlined">
                Volver
              </Button>
              <Button onClick={loadLogs} startIcon={<RefreshCw size={16} />} variant="contained">
                Recargar
              </Button>
            </Stack>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, gap: 1.5 }}>
            {[
              { label: 'Total', value: summary.total },
              { label: 'Correctos', value: summary.success },
              { label: 'Errores', value: summary.errorCount },
              { label: 'Estado', value: 'Backend' },
            ].map((item) => (
              <Paper key={item.label} elevation={0} sx={{ p: 2, borderRadius: 3, background: 'rgba(255,255,255,0.86)' }}>
                <Typography sx={{ color: '#7a9252', fontWeight: 800, fontSize: 12 }}>{item.label}</Typography>
                <Typography sx={{ fontWeight: 900, fontSize: 28, color: '#4f6d2b' }}>{item.value}</Typography>
              </Paper>
            ))}
          </Box>

          {loading ? (
            <Paper elevation={0} sx={{ p: 4, borderRadius: 4, display: 'flex', justifyContent: 'center' }}>
              <CircularProgress sx={{ color: '#5c7f2a' }} />
            </Paper>
          ) : error ? (
            <Paper elevation={0} sx={{ p: 3, borderRadius: 4, background: 'rgba(255,255,255,0.86)' }}>
              <Typography sx={{ fontWeight: 700 }}>{error}</Typography>
              <Typography sx={{ mt: 1, color: '#6d7d60' }}>
                Si tu rol no tiene permisos para ver logs, el backend responderá con acceso denegado.
              </Typography>
            </Paper>
          ) : (
            <Paper elevation={0} sx={{ p: 2, borderRadius: 4, background: 'rgba(255,255,255,0.88)' }}>
              <Stack spacing={1.5}>
                {logs.map((log) => (
                  <Box key={log.id}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                      <Box>
                        <Typography sx={{ fontWeight: 800, color: '#32412a' }}>{log.action}</Typography>
                        <Typography sx={{ color: '#6d7d60' }}>{log.item || 'Actividad del sistema'}</Typography>
                        <Typography sx={{ color: '#8a967d', fontSize: 12 }}>{formatDate(log.timestamp)}</Typography>
                      </Box>

                      <Chip
                        label={String(log.status || 'success')}
                        sx={{
                          fontWeight: 700,
                          textTransform: 'capitalize',
                          color: statusColor(log.status),
                          background: 'rgba(92,127,42,0.1)',
                        }}
                      />
                    </Stack>
                    {log.details && <Typography sx={{ mt: 1, color: '#5f6f55' }}>{log.details}</Typography>}
                    <Divider sx={{ mt: 1.5, borderColor: 'rgba(122,146,82,0.12)' }} />
                  </Box>
                ))}

                {logs.length === 0 && <Typography sx={{ color: '#6d7d60' }}>No hay eventos registrados aún.</Typography>}
              </Stack>
            </Paper>
          )}
        </Stack>
      </Container>
    </Box>
  );
}