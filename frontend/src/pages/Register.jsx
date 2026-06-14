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
import { UserPlus, Mail, Lock, ArrowLeft } from 'lucide-react';
import { useAlert } from '../context/AlertContext';
import API_BASE_URL from '../config';

export default function Register() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [confirmarContraseña, setConfirmarContraseña] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (contraseña !== confirmarContraseña) {
      showAlert('Las contraseñas no coinciden', 'error');
      return;
    }

    if (contraseña.length < 6) {
      showAlert('La contraseña debe tener al menos 6 caracteres', 'error');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: nombre, email, password: contraseña }),
      });

      const data = await res.json();

      if (res.ok) {
        showAlert('Usuario registrado exitosamente', 'success');
        navigate('/login');
      } else {
        showAlert(data.message || 'Error al registrar usuario', 'error');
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
                    NUEVA CUENTA
                  </Typography>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#314028', lineHeight: 1.05, mt: 0.75 }}>
                    Registro ARS
                  </Typography>
                  <Typography sx={{ color: '#6d7d60', mt: 1 }}>
                    Crea tu acceso para entrar al panel, ver actividad y usar el sistema de escaneo.
                  </Typography>
                </Box>

                <form onSubmit={handleSubmit}>
                  <Stack spacing={2}>
                    <TextField
                      fullWidth
                      label="Nombre de usuario"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      InputProps={{
                        startAdornment: <UserPlus size={18} style={{ marginRight: 10, color: '#5c7f2a' }} />,
                      }}
                    />

                    <TextField
                      fullWidth
                      label="Correo electrónico"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      InputProps={{
                        startAdornment: <Mail size={18} style={{ marginRight: 10, color: '#5c7f2a' }} />,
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

                    <TextField
                      fullWidth
                      label="Confirmar contraseña"
                      type="password"
                      value={confirmarContraseña}
                      onChange={(e) => setConfirmarContraseña(e.target.value)}
                      error={confirmarContraseña.length > 0 && contraseña !== confirmarContraseña}
                      helperText={
                        confirmarContraseña.length > 0 && contraseña !== confirmarContraseña
                          ? 'Las contraseñas no coinciden'
                          : 'Usa una contraseña de al menos 6 caracteres'
                      }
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
                      {submitting ? 'Registrando...' : 'Crear cuenta'}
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