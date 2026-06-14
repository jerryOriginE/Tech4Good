import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Box, Button, CircularProgress, Container, Paper, Stack, Typography } from '@mui/material';
import { ArrowLeft, UserRound } from 'lucide-react';
import { apiRequest } from '../services/api';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await apiRequest('/auth/profile');
        setProfile(data);
      } catch (err) {
        setError(err.message || 'No se pudo cargar el perfil');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', background: '#f3f8eb', py: 3, color: '#32412a' }}>
      <Container maxWidth="sm">
        <Stack spacing={2.5}>
          <Button component={Link} to="/dashboard" startIcon={<ArrowLeft size={16} />} variant="text" sx={{ width: 'fit-content' }}>
            Volver al panel
          </Button>

          {loading ? (
            <Paper elevation={0} sx={{ p: 4, borderRadius: 4, display: 'flex', justifyContent: 'center' }}>
              <CircularProgress sx={{ color: '#5c7f2a' }} />
            </Paper>
          ) : error ? (
            <Paper elevation={0} sx={{ p: 3, borderRadius: 4, background: 'rgba(255,255,255,0.86)' }}>
              <Typography sx={{ fontWeight: 700 }}>{error}</Typography>
            </Paper>
          ) : (
            <Paper elevation={0} sx={{ p: 3, borderRadius: 4, background: 'rgba(255,255,255,0.88)' }}>
              <Stack spacing={2} alignItems="center">
                <Avatar sx={{ width: 84, height: 84, bgcolor: 'rgba(92,127,42,0.12)', color: '#4f6d2b' }}>
                  <UserRound size={36} />
                </Avatar>

                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h5" sx={{ fontWeight: 900 }}>
                    {profile?.username || 'usuario'}
                  </Typography>
                  <Typography sx={{ color: '#6d7d60' }}>{profile?.role || 'member'}</Typography>
                </Box>

                <Box sx={{ width: '100%', display: 'grid', gap: 1.25 }}>
                  {[
                    ['ID', profile?.id],
                    ['Correo', profile?.email || 'No configurado'],
                    ['Registrado', profile?.created_at || 'N/A'],
                    ['Foto', profile?.profile_picture_url || 'Sin imagen'],
                  ].map(([label, value]) => (
                    <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                      <Typography sx={{ color: '#7a9252', fontWeight: 800 }}>{label}</Typography>
                      <Typography sx={{ fontWeight: 600, textAlign: 'right', color: '#32412a' }}>{value}</Typography>
                    </Box>
                  ))}
                </Box>
              </Stack>
            </Paper>
          )}
        </Stack>
      </Container>
    </Box>
  );
}