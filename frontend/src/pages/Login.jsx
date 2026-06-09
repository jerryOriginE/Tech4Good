import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Stack,
  Avatar,
  Chip,
} from '@mui/material';

import { styled } from '@mui/material/styles';

import { motion } from 'framer-motion';

import {
  ShieldCheck,
  User,
  Lock,
  Sparkles,
} from 'lucide-react';

import { useAlert } from '../context/AlertContext';
import API_BASE_URL from '../config';

export default function Login() {
  const [usuario, setUsuario] = useState('');
  const [contraseña, setContraseña] = useState('');

  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: usuario,
        password: contraseña,
      }),
    });

    if (res.ok) {
      const data = await res.json();

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      localStorage.setItem('username', data.username);
      localStorage.setItem('id', data.id);

      showAlert('Inicio de sesión exitoso', 'success');

      window.dispatchEvent(new Event('userUpdated'));

      navigate('/team/dashboard');
    } else {
      showAlert('Credenciales inválidas', 'error');
    }
  };

  return (
    <Container>

      {/* SIDEBAR DECORATIVO */}
      <LeftPanel>

        <LogoSection>

          <LogoBox>
            B
          </LogoBox>

          <Box>
            <Typography
              variant="h5"
              fontWeight={800}
            >
              ARS
            </Typography>

            <Typography
              variant="body2"
              sx={{ opacity: 0.7 }}
            >
              Plataforma administrativa
            </Typography>
          </Box>

        </LogoSection>

        <Box sx={{ mt: 6 }}>

          <Chip
            icon={<Sparkles size={14} />}
            label="Sistema Seguro"
            sx={{
              background: '#d4ffe1',
              color: '#14532d',
              fontWeight: 700,
              mb: 3,
            }}
          />

          <Typography
            variant="h3"
            fontWeight={900}
            sx={{
              lineHeight: 1.1,
              mb: 3,
            }}
          >
            Acceso al
            <br />
            panel principal
          </Typography>

          <Typography
            sx={{
              opacity: 0.7,
              maxWidth: 400,
            }}
          >
            Gestiona usuarios, monitorea actividades y administra
            toda la plataforma desde un solo lugar.
          </Typography>

        </Box>

        <StatsCard
          component={motion.div}
          whileHover={{
            y: -6,
          }}
        >

          <Row>

            <Box>
              <Typography
                variant="body2"
                sx={{ opacity: 0.7 }}
              >
                Seguridad activa
              </Typography>

              <Typography
                variant="h4"
                fontWeight={800}
              >
                99.9%
              </Typography>
            </Box>

            <Avatar
              sx={{
                bgcolor: '#7bff9d',
                color: '#000',
              }}
            >
              <ShieldCheck size={20} />
            </Avatar>

          </Row>

        </StatsCard>

      </LeftPanel>

      {/* LOGIN */}
      <RightPanel>

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
        >

          <LoginCard>

            <Typography
              variant="h4"
              fontWeight={800}
              mb={1}
            >
              Iniciar Sesión
            </Typography>

            <Typography
              sx={{
                opacity: 0.7,
                mb: 4,
              }}
            >
              Acceso para administradores de ARS
            </Typography>

            <form onSubmit={handleSubmit}>

              <Stack spacing={3}>

                <StyledTextField
                  fullWidth
                  label="Usuario"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <User
                        size={18}
                        style={{
                          marginRight: 10,
                          color: '#7bff9d',
                        }}
                      />
                    ),
                  }}
                />

                <StyledTextField
                  fullWidth
                  type="password"
                  label="Contraseña"
                  value={contraseña}
                  onChange={(e) => setContraseña(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <Lock
                        size={18}
                        style={{
                          marginRight: 10,
                          color: '#7bff9d',
                        }}
                      />
                    ),
                  }}
                />

                <PrimaryButton
                  type="submit"
                  variant="contained"
                  fullWidth
                >
                  Entrar al sistema
                </PrimaryButton>

              </Stack>

            </form>

          </LoginCard>

        </motion.div>

      </RightPanel>

    </Container>
  );
}

/* =========================
STYLES
========================= */

const Container = styled(Box)({
  minHeight: '100vh',
  display: 'flex',
  background: '#7a7030',
  color: '#fff',
});

const LeftPanel = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: 50,

  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',

  background: 'rgba(255,255,255,0.04)',
  backdropFilter: 'blur(20px)',

  borderRight: '1px solid rgba(255,255,255,0.08)',

  [theme.breakpoints.down('md')]: {
    display: 'none',
  },
}));

const RightPanel = styled(Box)(({ theme }) => ({
  width: 520,

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  padding: 30,

  [theme.breakpoints.down('md')]: {
    width: '100%',
  },
}));

const LoginCard = styled(Paper)({
  width: 420,
  maxWidth: '100%',

  padding: 40,
  borderRadius: 32,

  background: 'rgba(255,255,255,0.08)',

  backdropFilter: 'blur(20px)',

  border: '1px solid rgba(255,255,255,0.1)',

  color: '#fff',

  boxShadow: '0 10px 40px rgba(0,0,0,0.25)',
});

const StyledTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: 18,
    background: 'rgba(255,255,255,0.06)',
    color: '#fff',

    '& fieldset': {
      borderColor: 'rgba(255,255,255,0.08)',
    },

    '&:hover fieldset': {
      borderColor: '#7bff9d',
    },

    '&.Mui-focused fieldset': {
      borderColor: '#7bff9d',
    },
  },

  '& .MuiInputLabel-root': {
    color: 'rgba(255,255,255,0.7)',
  },
});

const PrimaryButton = styled(Button)({
  marginTop: 10,
  height: 56,

  borderRadius: 18,

  textTransform: 'none',

  fontWeight: 800,
  fontSize: 16,

  background:
    'linear-gradient(90deg,#38ef7d,#11998e)',

  color: '#000',

  boxShadow:
    '0 10px 30px rgba(56,239,125,0.35)',

  '&:hover': {
    background:
      'linear-gradient(90deg,#4dff95,#1ac7b6)',
  },
});

const LogoSection = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: 14,
});

const LogoBox = styled(Box)({
  width: 60,
  height: 60,

  borderRadius: 20,

  background:
    'linear-gradient(135deg,#7bff9d,#00d084)',

  color: '#000',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  fontWeight: 900,
  fontSize: 24,
});

const StatsCard = styled(Paper)({
  marginTop: 40,

  padding: 24,

  borderRadius: 28,

  background:
    'linear-gradient(135deg,#174d2b,#0f2d1a)',

  color: '#fff',
});

const Row = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});