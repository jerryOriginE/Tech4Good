import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { motion } from 'framer-motion';
import { ShieldCheck, User, Lock, ArrowLeft } from 'lucide-react';
import { useAlert } from '../context/AlertContext';
import API_BASE_URL from '../config';

export default function Login() {
  const [usuario, setUsuario] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usuario, password: contraseña }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        localStorage.setItem('username', data.username);
        localStorage.setItem('id', data.id);

        showAlert('Inicio de sesión exitoso', 'success');
        window.dispatchEvent(new Event('userUpdated'));
        navigate('/dashboard');
      } else {
        showAlert('Credenciales inválidas', 'error');
      }
    } catch (err) {
      console.error(err);
      showAlert('Error del servidor', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top, rgba(182, 222, 127, 0.28) 0%, rgba(240, 246, 228, 0.96) 32%, #edf5e4 100%)',
        py: { xs: 2, md: 4 },
      }}
    >
      <Container maxWidth="sm">
        <Stack spacing={2}>
          <Button component={Link} to="/" startIcon={<ArrowLeft size={16} />} sx={{ width: 'fit-content', color: '#4f6d2b' }}>
            Volver al inicio
          </Button>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                borderRadius: 5,
                background: 'rgba(255,255,255,0.86)',
                border: '1px solid rgba(122,146,82,0.14)',
                boxShadow: '0 18px 50px rgba(91, 116, 49, 0.12)',
              }}
            >
              <Stack spacing={3}>
                <Box>
                  <Typography variant="overline" sx={{ color: '#7a9252', letterSpacing: 3, fontWeight: 800 }}>
                    ACCESO SEGURO
                  </Typography>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#314028', lineHeight: 1.05, mt: 0.75 }}>
                    ARS
                  </Typography>
                  <Typography sx={{ color: '#6d7d60', mt: 1 }}>
                    Inicia sesión para ver tu QR, seguir tus puntos y revisar la actividad del contenedor inteligente.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    p: 2,
                    borderRadius: 4,
                    background: 'linear-gradient(180deg, rgba(247,251,240,0.95), rgba(233,242,216,0.85))',
                    border: '1px solid rgba(122,146,82,0.12)',
                  }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <ShieldCheck size={26} color="#5c7f2a" />
                    <Box>
                      <Typography sx={{ fontWeight: 800, color: '#314028' }}>Plataforma de puntos</Typography>
                      <Typography sx={{ color: '#6d7d60', fontSize: 14 }}>
                        Cada uso del bin suma puntos según lo detectado por el sistema.
                      </Typography>
                    </Box>
                  </Stack>
                </Box>

                <form onSubmit={handleSubmit}>
                  <Stack spacing={2}>
                    <TextField
                      fullWidth
                      label="Usuario"
                      value={usuario}
                      onChange={(e) => setUsuario(e.target.value)}
                      InputProps={{
                        startAdornment: <User size={18} style={{ marginRight: 10, color: '#5c7f2a' }} />,
                      }}
                    />

                    <TextField
                      fullWidth
                      label="Contraseña"
                      type="password"
                      value={contraseña}
                      onChange={(e) => setContraseña(e.target.value)}
                      InputProps={{
                        startAdornment: <Lock size={18} style={{ marginRight: 10, color: '#5c7f2a' }} />,
                      }}
                    />

                    <Button
                      fullWidth
                      variant="contained"
                      type="submit"
                      disabled={submitting}
                      sx={{
                        mt: 0.5,
                        background: 'linear-gradient(180deg, #6f8e3b, #5c7f2a)',
                        color: '#fff',
                        fontWeight: 800,
                        py: 1.35,
                        '&:hover': { background: 'linear-gradient(180deg, #5c7f2a, #4f6d24)' },
                      }}
                    >
                      {submitting ? 'Ingresando...' : 'Entrar al panel'}
                    </Button>
                  </Stack>
                </form>
              </Stack>
            </Paper>
          </motion.div>
        </Stack>
      </Container>
    </Box>
  );
}