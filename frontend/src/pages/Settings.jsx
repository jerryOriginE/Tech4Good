import { Link } from 'react-router-dom';
import { Box, Button, Container, Paper, Stack, Switch, Typography } from '@mui/material';
import { ArrowLeft, LogOut, ShieldCheck, Sparkles, UserCog } from 'lucide-react';

export default function SettingsPage() {
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.removeItem('id');
    window.dispatchEvent(new Event('userUpdated'));
    window.location.href = '/login';
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#f3f8eb', py: 3, color: '#32412a' }}>
      <Container maxWidth="md">
        <Stack spacing={2.5}>
          <Button component={Link} to="/dashboard" startIcon={<ArrowLeft size={16} />} variant="text" sx={{ width: 'fit-content' }}>
            Volver al panel
          </Button>

          <Paper elevation={0} sx={{ p: 3, borderRadius: 4, background: 'rgba(255,255,255,0.88)' }}>
            <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
              Ajustes
            </Typography>
            <Typography sx={{ color: '#6d7d60' }}>
              Configuración básica para esta primera versión móvil.
            </Typography>
          </Paper>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
            {[
              { title: 'Accesibilidad', icon: <ShieldCheck size={24} />, text: 'Contraste alto y controles grandes para uso en el móvil.' },
              { title: 'Privacidad', icon: <UserCog size={24} />, text: 'El acceso queda restringido al token local y a los permisos del backend.' },
              { title: 'Personalización', icon: <Sparkles size={24} />, text: 'La paleta se inspira en el concepto de referencia y se puede ajustar por sección.' },
              { title: 'Cuenta', icon: <LogOut size={24} />, text: 'Cierra sesión y vuelve a la pantalla de acceso cuando quieras.' },
            ].map((item) => (
              <Paper key={item.title} elevation={0} sx={{ p: 3, borderRadius: 4, background: 'rgba(255,255,255,0.88)' }}>
                <Stack spacing={1.5}>
                  <Box sx={{ color: '#4f6d2b' }}>{item.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {item.title}
                  </Typography>
                  <Typography sx={{ color: '#6d7d60' }}>{item.text}</Typography>
                  <Switch defaultChecked color="success" />
                </Stack>
              </Paper>
            ))}
          </Box>

          <Paper elevation={0} sx={{ p: 3, borderRadius: 4, background: 'rgba(255,255,255,0.88)' }}>
            <Typography sx={{ fontWeight: 800, mb: 1 }}>Sesión</Typography>
            <Typography sx={{ color: '#6d7d60', mb: 2 }}>
              Si necesitas cambiar de usuario o probar otro rol, sal de la sesión actual.
            </Typography>
            <Button variant="contained" onClick={handleLogout} sx={{ background: '#5c7f2a', '&:hover': { background: '#4f6d24' } }}>
              Cerrar sesión
            </Button>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}