import { Link } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  Avatar,
  IconButton,
  Tooltip,
  useScrollTrigger,
  Slide,
  CircularProgress,
  Menu,
  MenuItem,
} from '@mui/material';
import { Menu as MenuIcon, ArrowDropDown } from '@mui/icons-material';
import LogoutIcon from '@mui/icons-material/Logout';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import API_BASE_URL from '../config';
import CloseIcon from '@mui/icons-material/Close';


function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [isBackendAwake, setIsBackendAwake] = useState(false);
  const [checkingBackend, setCheckingBackend] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  const [dashboardMenu, setDashboardMenu] = useState(null);

  // Promo banner state
  const [showPromoBanner, setShowPromoBanner] = useState(false); // default to true, show the banner initially
  const [bannerMessage, setBannerMessage] = useState("¡Nos alegra anunciar que el servidor está en línea!"); // Message for the banner

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/health`, { cache: 'no-store' });
        if (res.ok) setIsBackendAwake(true);
      } catch {
        setIsBackendAwake(false);
      } finally {
        setCheckingBackend(false);
      }
    };

    checkBackend();
    const interval = setInterval(checkBackend, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      const username = localStorage.getItem('username');
      const role = localStorage.getItem('role');
      if (!token || !username || !role) return setUserInfo(null);

      try {
        const [, payload] = token.split('.');
        const decoded = JSON.parse(atob(payload));

        const res = await fetch(`${API_BASE_URL}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const data = await res.json();
          setUserInfo({
            ...decoded,
            display_name: data.display_name,
            role: data.role,
            profile_picture_url: data.profile_picture_url,
          });
        } else {
          setUserInfo(decoded);
        }
      } catch (err) {
        console.error('Error loading user info:', err);
        setUserInfo(null);
      }
    };

    loadUser();
    window.addEventListener('storage', loadUser);
    window.addEventListener('userUpdated', loadUser);
    return () => {
      window.removeEventListener('storage', loadUser);
      window.removeEventListener('userUpdated', loadUser);
    };
  }, []);

  const loggedIn = !!userInfo;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    window.location.href = '/login';
  };

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleDashboardOpen = (event) => setDashboardMenu(event.currentTarget);
  const handleDashboardClose = () => setDashboardMenu(null);

  const menuLinks = [
    { label: 'Inicio', to: '/' },
    { label: 'Inventario', to: '/dashboard' },
    //{ label: 'Máquinas', to: '/machines' },
    { label: 'Blog', to: '/blog' },
    ...(loggedIn && (userInfo?.role === 'admin' || userInfo?.role === 'mentor' || userInfo?.role === 'senior' || userInfo?.role === 'member')
      ? [{ label: 'Escanear', to: '/scan' }]
      : []),
    { label: 'Robot', to: '/robot' },
    { label: 'Pits', to: '/pits' },
    //...(loggedIn && (userInfo?.role === 'admin' || userInfo?.role === 'mentor')
    //  ? [{ label: 'Panel Admin', to: '/admin' }]
    //  : []),
  ];

  return (
    <>
      {/* Promo Banner */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          background: 'linear-gradient(90deg, #7a9252 0%, #5c7f2a 100%)',
          color: '#0a0a0f',
          display: showPromoBanner ? 'flex' : 'none',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 20px',
          zIndex: 9999,
          boxShadow: '0 4px 15px rgba(0, 229, 255, 0.3)',
          fontWeight: 600,
          fontSize: '1rem',
          textAlign: 'center',
          borderBottomLeftRadius: '16px',
          borderBottomRightRadius: '16px',
          opacity: showPromoBanner ? 1 : 0,
          transform: showPromoBanner ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.4s ease, opacity 0.4s ease',
        }}
      >
        <Typography
          sx={{
            flex: 1,
            fontSize: '1.1rem',
            textAlign: 'left',
            color: '#0a0a0f',
            fontWeight: 700,
            letterSpacing: '0.5px',
            textShadow: '0 0 4px rgba(122, 146, 82, 0.4)',
          }}
        >
          {bannerMessage}
        </Typography>

        <IconButton
          onClick={() => setShowPromoBanner(false)}
          sx={{
            color: '#0a0a0f',
            backgroundColor: 'rgba(255,255,255,0.18)',
            borderRadius: '12px',
            p: 0.5,
            ml: 2,
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.3)',
              transform: 'rotate(90deg)',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>




      {/* Main Navbar */}
      <HideOnScroll>
        <AppBar
          position="fixed"
          sx={{
            background: 'rgba(243, 248, 235, 0.92)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(122, 146, 82, 0.22)',
            boxShadow: '0 0 25px rgba(92,127,42,0.12)',
          }}
        >

          {/* Animated top scan line */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '2px',
              width: '100%',
              background: 'linear-gradient(90deg, transparent, #5c7f2a, transparent)',
              animation: 'scan 3s linear infinite',
              '@keyframes scan': {
                '0%': { transform: 'translateX(-100%)' },
                '100%': { transform: 'translateX(100%)' },
              },
            }}
          />

          <Toolbar sx={{ minHeight: 56, py: 0.5, px: 2, justifyContent: 'space-between' }}>
            {/* Left side: title + status */}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              {['admin', 'mentor', 'senior', 'member', 'guest'].includes(userInfo?.role) && (
            <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: "#5c7f2a", mr: 1 }}>
              <MenuIcon />
            </IconButton>)}
              <motion.div
                animate={{
                  textShadow: ['0 0 5px #5c7f2a', '0 0 20px #7a9252', '0 0 5px #5c7f2a'],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: 1.5,
                    color: '#5c7f2a',
                    fontFamily: 'Orbitron, sans-serif',
                  }}
                >
                  ARS SYSTEM
                </Typography>
              </motion.div>

              {/* Backend status indicator */}
              <Box
                sx={{
                  display: { xs: 'none', sm: 'flex' },
                  alignItems: 'center',
                  bgcolor: 'rgba(0,191,255,0.08)',
                  border: '1px solid rgba(0,191,255,0.3)',
                  borderRadius: '10px',
                  px: 1.2,
                  py: 0.2,
                  gap: 1,
                  minWidth: 160,
                }}
              >
                {checkingBackend ? (
                  <CircularProgress size={12} sx={{ color: '#5c7f2a' }} />
                ) : (
                  <Box
                    component={motion.div}
                    animate={{
                      opacity: isBackendAwake ? [1, 0.6, 1] : [0.3, 1, 0.3],
                      scale: isBackendAwake ? [1, 1.05, 1] : [0.9, 1, 0.9],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: isBackendAwake ? '#5c7f2a' : '#7a9252',
                      boxShadow: isBackendAwake
                        ? '0 0 10px #5c7f2a'
                        : '0 0 10px #7a9252',
                    }}
                  />
                )}
                <Typography
                  variant="caption"
                  sx={{
                    color: isBackendAwake ? '#aaffcc' : '#a8cfff',
                    fontWeight: 600,
                    textShadow: '0 0 6px rgba(0,229,255,0.6)',
                  }}
                >
                  {checkingBackend
                    ? 'Comprobando...'
                    : isBackendAwake
                      ? 'Servidor en línea'
                      : 'Servidor dormido'}
                </Typography>
              </Box>
            </Box>

            {/* Right side: nav links */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1.2 }}>
              {menuLinks.map((link) => (
                <motion.div key={link.to} whileHover={{ scale: 1.05, y: -1 }}>
                  <Button
                    color="inherit"
                    component={Link}
                    to={link.to}
                    sx={{
                      color: '#a8cfff',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      px: 1.5,
                      py: 0.5,
                      textTransform: 'none',
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 0,
                        bottom: 0,
                        width: 0,
                        height: '2px',
                        background: 'linear-gradient(90deg, #7a9252, #5c7f2a)',
                        transition: 'width 0.3s ease',
                      },
                      '&:hover::after': { width: '100%' },
                    }}
                  >
                    {link.label}
                  </Button>
                </motion.div>
              ))}

              {/* Dashboard Dropdown */}
              {/*
              <Box>
                <Button
                  color="inherit"
                  onClick={handleDashboardOpen}
                  endIcon={<ArrowDropDown />}
                  sx={{
                    color: '#a8cfff',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    px: 1.5,
                    py: 0.5,
                    textTransform: 'none',
                  }}
                >
                  Dashboard
                </Button>
                <Menu
                  anchorEl={dashboardMenu}
                  open={Boolean(dashboardMenu)}
                  onClose={handleDashboardClose}
                  PaperProps={{
                    sx: {
                      backgroundColor: '#001a33',
                      color: '#a8cfff',
                      border: '1px solid rgba(122,146,82,0.35)',
                      mt: 1,
                    },
                  }}
                >
                  <MenuItem component={Link} to="/dashboard" onClick={handleDashboardClose}>
                    Inventario
                  </MenuItem>
                  <MenuItem component={Link} to="/machines" onClick={handleDashboardClose}>
                    Máquinas
                  </MenuItem>
                </Menu>
              </Box>
              */}
              {/* Profile */}
              {loggedIn ? (
                <Box
                  component={Link}
                  to="/profile"
                  sx={{
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    bgcolor: 'rgba(0,191,255,0.08)',
                    border: '1px solid rgba(0,191,255,0.3)',
                    borderRadius: '30px',
                    px: 1.2,
                    py: 0.2,
                    ml: 1,
                    boxShadow: '0 0 10px rgba(0,191,255,0.3)',
                    transition: '0.3s',
                    cursor: 'pointer',
                    '&:hover': {
                      boxShadow: '0 0 15px rgba(0,191,255,0.6)',
                      transform: 'scale(1.03)',
                    },
                  }}
                >
                  <Avatar
                    src={
                      userInfo?.profile_picture_url
                        ? `${API_BASE_URL}${userInfo.profile_picture_url}`
                        : undefined
                    }
                    sx={{
                      width: 28,
                      height: 28,
                      bgcolor: '#5c7f2a',
                      fontSize: '0.75rem',
                      color: '#001a33',
                      fontWeight: 'bold',
                      mr: 1,
                      boxShadow: '0 0 10px rgba(92,127,42,0.35)',
                    }}
                  >
                    {userInfo?.display_name?.[0]?.toUpperCase() ||
                      userInfo?.username?.[0]?.toUpperCase() ||
                      '?'}
                  </Avatar>

                  <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                    <Typography variant="body2" sx={{ color: '#a8cfff', fontWeight: 600 }}>
                      {userInfo?.display_name || userInfo?.username}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: userInfo?.role === 'admin' ? '#5c7f2a' : '#7a9252',
                        fontSize: '0.7rem',
                        textTransform: 'capitalize',
                      }}
                    >
                      {userInfo?.role || 'Miembro'}
                    </Typography>
                  </Box>

                  <Tooltip title="Cerrar sesión">
                    <IconButton
                      onClick={(e) => {
                        e.preventDefault();
                        handleLogout();
                      }}
                      size="small"
                      sx={{
                        color: '#ff6b6b',
                        ml: 1,
                        '&:hover': { color: '#ff4d4d', transform: 'scale(1.1)' },
                        transition: '0.2s',
                      }}
                    >
                      <LogoutIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              ) : (
                <Button
                  color="inherit"
                  component={Link}
                  to="/login"
                  sx={{
                    color: '#5c7f2a',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    px: 1.5,
                  }}
                >
                  Iniciar Sesión
                </Button>
              )}
            </Box>

            {/* Mobile unchanged */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
              {loggedIn && (
                <Box
                  component={Link}
                  to="/profile"
                  sx={{
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    mr: 1,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 30,
                      height: 30,
                      bgcolor: '#5c7f2a',
                      fontSize: '0.8rem',
                      color: '#001a33',
                      fontWeight: 'bold',
                      boxShadow: '0 0 10px rgba(92,127,42,0.35)',
                      transition: '0.2s',
                      '&:hover': {
                        boxShadow: '0 0 15px rgba(92,127,42,0.55)',
                        transform: 'scale(1.08)',
                      },
                    }}
                  >
                    {userInfo?.display_name?.[0]?.toUpperCase() ||
                      userInfo?.username?.[0]?.toUpperCase() ||
                      '?'}
                  </Avatar>
                </Box>
              )}

              <IconButton onClick={handleMenuOpen} sx={{ color: '#5c7f2a' }}>
                <MenuIcon />
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                PaperProps={{
                  sx: {
                    backgroundColor: '#001a33',
                    color: '#a8cfff',
                    border: '1px solid rgba(122,146,82,0.35)',
                    mt: 1,
                  },
                }}
              >
                <MenuItem component={Link} to="/dashboard" onClick={handleMenuClose}>
                  Inventario
                </MenuItem>
                <MenuItem component={Link} to="/machines" onClick={handleMenuClose}>
                  Máquinas
                </MenuItem>

                {menuLinks.map((link) => (
                  <MenuItem
                    key={link.to}
                    component={Link}
                    to={link.to}
                    onClick={handleMenuClose}
                    sx={{
                      '&:hover': { backgroundColor: 'rgba(0,191,255,0.1)' },
                    }}
                  >
                    {link.label}
                  </MenuItem>
                ))}

                {loggedIn ? (
                  <MenuItem
                    onClick={() => {
                      handleLogout();
                      handleMenuClose();
                    }}
                    sx={{
                      color: '#ff6b6b',
                      '&:hover': { backgroundColor: 'rgba(255,0,0,0.1)' },
                    }}
                  >
                    Cerrar Sesión
                  </MenuItem>
                ) : (
                  <MenuItem component={Link} to="/login" onClick={handleMenuClose}>
                    Iniciar Sesión
                  </MenuItem>
                )}
              </Menu>
            </Box>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

    </>
  );

};

export default Navbar;
