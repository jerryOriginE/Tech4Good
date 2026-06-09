import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useAlert } from '../context/AlertContext';
import API_BASE_URL from '../config';

export default function Register() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [confirmarContraseña, setConfirmarContraseña] = useState('');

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

    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: nombre,
          email,
          password: contraseña,
        }),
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
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top, #001a33 0%, #000000 80%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Paper
          elevation={10}
          sx={{
            p: 5,
            borderRadius: 4,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            border: '1px solid rgba(0,191,255,0.4)',
            boxShadow: '0 0 20px rgba(0,191,255,0.3)',
            textAlign: 'center',
            width: 400,
            maxWidth: '90%',
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              color: '#00BFFF',
              textShadow: '0 0 10px rgba(0,191,255,0.8)',
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: 700,
            }}
          >
            Registrarse
          </Typography>

          <Typography
            variant="body2"
            sx={{ mb: 3, color: '#a8cfff' }}
          >
            Crear una nueva cuenta en BALAM 3527
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Nombre de usuario"
              margin="normal"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              InputLabelProps={{
                style: { color: '#a8cfff' },
              }}
              InputProps={{
                style: { color: 'white' },
              }}
            />

            <TextField
              fullWidth
              label="Correo electrónico"
              type="email"
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputLabelProps={{
                style: { color: '#a8cfff' },
              }}
              InputProps={{
                style: { color: 'white' },
              }}
            />

            <TextField
              fullWidth
              label="Contraseña"
              type="password"
              margin="normal"
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              InputLabelProps={{
                style: { color: '#a8cfff' },
              }}
              InputProps={{
                style: { color: 'white' },
              }}
            />

            <TextField
              fullWidth
              label="Confirmar contraseña"
              type="password"
              margin="normal"
              value={confirmarContraseña}
              onChange={(e) =>
                setConfirmarContraseña(e.target.value)
              }
              error={
                confirmarContraseña.length > 0 &&
                contraseña !== confirmarContraseña
              }
              helperText={
                confirmarContraseña.length > 0 &&
                contraseña !== confirmarContraseña
                  ? 'Las contraseñas no coinciden'
                  : ''
              }
              InputLabelProps={{
                style: { color: '#a8cfff' },
              }}
              InputProps={{
                style: { color: 'white' },
              }}
              FormHelperTextProps={{
                style: { color: '#ff6b6b' },
              }}
            />

            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{
                mt: 3,
                background:
                  'linear-gradient(90deg, #003366, #00BFFF)',
                color: 'white',
                fontWeight: 700,
                '&:hover': {
                  background:
                    'linear-gradient(90deg, #004080, #1ec8ff)',
                  boxShadow:
                    '0 0 15px rgba(0,191,255,0.6)',
                },
              }}
            >
              Registrarse
            </Button>
          </form>
        </Paper>
      </motion.div>
    </Box>
  );
}