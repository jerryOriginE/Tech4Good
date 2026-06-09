import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Button,
  Avatar,
  LinearProgress,
  IconButton,
  Paper,
  BottomNavigation,
  BottomNavigationAction,
  Stack,
  Chip,
} from "@mui/material";

import { styled } from "@mui/material/styles";

import { motion } from "framer-motion";

import {
  Home,
  QrCode,
  Activity,
  User,
  Menu,
  Leaf,
  ShieldCheck,
  LogOut,
  Bell,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export default function ARSDashboard() {
  const [activeTab, setActiveTab] = useState("home");

  const [newsIndex, setNewsIndex] = useState(0);

  const news = [
    "🌱 Nuevo centro de reciclaje disponible en ARS Norte",
    "♻️ Obtén doble puntuación este fin de semana",
    "🚀 Nueva actualización de recompensas ecológicas",
    "🌍 Más de 20,000kg reciclados este mes",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setNewsIndex((prev) => (prev + 1) % news.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const activities = [
    {
      title: "300 puntos obtenidos",
      text: "Categorías recicladas",
      points: "+300",
    },
    {
      title: "Reciclaje completado",
      text: "Centro ARS Norte",
      points: "+150",
    },
    {
      title: "Nuevo nivel desbloqueado",
      text: "Nivel Plata",
      points: "+500",
    },
  ];

  return (
    <Container>

      {/* SIDEBAR */}
      <Sidebar>

        <LogoSection>
          <LogoBox>A</LogoBox>

          <Box>
            <Typography variant="h6" fontWeight={800}>
              ARS ECO
            </Typography>

            <Typography variant="body2" sx={{ opacity: 0.6 }}>
              Plataforma sustentable
            </Typography>
          </Box>
        </LogoSection>

        <Stack spacing={1.5}>
          <NavButton active={activeTab === "home"}>
            <Home size={18} />
            Inicio
          </NavButton>

          <NavButton active={activeTab === "key"}>
            <QrCode size={18} />
            Llave digital
          </NavButton>

          <NavButton active={activeTab === "activity"}>
            <Activity size={18} />
            Actividad
          </NavButton>

          <NavButton active={activeTab === "profile"}>
            <User size={18} />
            Perfil
          </NavButton>
        </Stack>

        <LogoutButton>
          <LogOut size={18} />
          Cerrar sesión
        </LogoutButton>
      </Sidebar>

      {/* MAIN */}
      <Main>

        {/* HEADER */}
        <Header>

          <Box>
            <Typography variant="h4" fontWeight={800}>
              Hola, Ana 👋
            </Typography>

            <Typography sx={{ opacity: 0.7 }}>
              Sigue ayudando al planeta hoy
            </Typography>
          </Box>

          <HeaderRight>

            <NotificationButton>
              <Bell size={18} />
            </NotificationButton>

            <ProfileSection>

              <Box textAlign="right">
                <Typography fontWeight={700}>
                  Ana García
                </Typography>

                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  Nivel Plata · 9,800 pts
                </Typography>
              </Box>

              <Avatar
                sx={{
                  bgcolor: "#7bff9d",
                  color: "#000",
                  fontWeight: 800,
                }}
              >
                A
              </Avatar>
            </ProfileSection>
          </HeaderRight>
        </Header>

        {/* GRID */}
        <ContentGrid>

          {/* CARD 1 */}
          <AnimatedCard
            component={motion.div}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
          >
            <Row>

              <Chip
                icon={<Sparkles size={14} />}
                label="Eco Score"
                sx={{
                  background: "#d4ffe1",
                  color: "#14532d",
                  fontWeight: 700,
                }}
              />

              <TrendingUp color="#1f5d2e" />
            </Row>

            <PointsText>
              9,800
            </PointsText>

            <Typography sx={{ color: "#5f5f5f", mb: 2 }}>
              Faltan 10,200 pts para desbloquear Nivel Oro
            </Typography>

            <LinearProgress
              variant="determinate"
              value={49}
              sx={{
                height: 12,
                borderRadius: 999,
                backgroundColor: "#d9d9d9",

                "& .MuiLinearProgress-bar": {
                  background:
                    "linear-gradient(90deg,#38ef7d,#11998e)",
                },
              }}
            />
          </AnimatedCard>

          {/* CARD 2 */}
          <GlassCard
            component={motion.div}
            whileHover={{
              y: -8,
            }}
          >
            <Row>

              <Typography variant="h6" fontWeight={700}>
                Llave Digital
              </Typography>

              <ShieldCheck color="#7bff9d" />
            </Row>

            <QRContainer>

              <QRPlaceholder
                component={motion.div}
                animate={{
                  rotate: [0, 1, -1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                QR
              </QRPlaceholder>

              <Typography sx={{ mt: 2, opacity: 0.8 }}>
                Escanea para reciclar
              </Typography>

              <PrimaryButton variant="contained">
                Descargar QR
              </PrimaryButton>
            </QRContainer>
          </GlassCard>

          {/* CARD 3 */}
          <GreenCard
            component={motion.div}
            whileHover={{
              y: -8,
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              mb={3}
            >
              Actividad reciente
            </Typography>

            <Stack spacing={2}>
              {activities.map((item, index) => (
                <ActivityCard
                  key={index}
                  component={motion.div}
                  whileHover={{
                    x: 5,
                  }}
                >
                  <Box>
                    <Typography fontWeight={700}>
                      {item.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{ opacity: 0.7 }}
                    >
                      {item.text}
                    </Typography>
                  </Box>

                  <Typography
                    fontWeight={800}
                    color="#9dffb3"
                  >
                    {item.points}
                  </Typography>
                </ActivityCard>
              ))}
            </Stack>
          </GreenCard>
        </ContentGrid>

        {/* NEWS TICKER */}
        <NewsBar>

          <NewsLabel>
            Noticias
          </NewsLabel>

          <motion.div
            key={newsIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Typography fontWeight={600}>
              {news[newsIndex]}
            </Typography>
          </motion.div>
        </NewsBar>

        {/* MOBILE NAV */}
        <MobileBottomNav
          value={activeTab}
          onChange={(e, value) => setActiveTab(value)}
        >
          <BottomNavigationAction
            value="home"
            icon={<Home />}
            label="Inicio"
          />

          <BottomNavigationAction
            value="key"
            icon={<QrCode />}
            label="QR"
          />

          <BottomNavigationAction
            value="activity"
            icon={<Activity />}
            label="Actividad"
          />

          <BottomNavigationAction
            value="profile"
            icon={<User />}
            label="Perfil"
          />
        </MobileBottomNav>

      </Main>
    </Container>
  );
}

/* =========================
STYLES
========================= */

const Container = styled(Box)({
  minHeight: "100vh",
  display: "flex",
  background:
    "#7a7030",
  color: "white",
});

const Sidebar = styled(Box)(({ theme }) => ({
  width: 280,
  padding: 24,
  display: "flex",
  flexDirection: "column",

  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(20px)",

  borderRight: "1px solid rgba(255,255,255,0.08)",

  [theme.breakpoints.down("lg")]: {
    display: "none",
  },
}));

const Main = styled(Box)({
  flex: 1,
  display: "flex",
  flexDirection: "column",
});

const Header = styled(Box)({
  height: 90,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 28px",

  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(20px)",
});

const HeaderRight = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 18,
});

const NotificationButton = styled(IconButton)({
  background: "rgba(255,255,255,0.08)",
  color: "#fff",
});

const ContentGrid = styled(Box)(({ theme }) => ({
  padding: 28,
  display: "grid",
  gap: 24,
  gridTemplateColumns: "repeat(3,1fr)",

  [theme.breakpoints.down("lg")]: {
    gridTemplateColumns: "1fr",
  },
}));

const AnimatedCard = styled(Paper)({
  borderRadius: 30,
  padding: 24,
  background: "#fff",
  color: "#000",

  boxShadow:
    "0 10px 40px rgba(0,0,0,0.25)",
});

const GlassCard = styled(Paper)({
  borderRadius: 30,
  padding: 24,

  background: "rgba(255,255,255,0.08)",
  color: "#fff",

  backdropFilter: "blur(20px)",

  border: "1px solid rgba(255,255,255,0.1)",
});

const GreenCard = styled(Paper)({
  borderRadius: 30,
  padding: 24,

  background:
    "linear-gradient(135deg,#174d2b,#0f2d1a)",

  color: "#fff",
});

const NavButton = styled(Button)(({ active }) => ({
  justifyContent: "flex-start",
  gap: 12,
  height: 56,
  borderRadius: 18,
  textTransform: "none",
  fontWeight: 700,

  background: active
    ? "linear-gradient(90deg,#7bff9d,#2dd4bf)"
    : "transparent",

  color: active ? "#000" : "#fff",
}));

const LogoutButton = styled(Button)({
  marginTop: "auto",
  height: 56,
  borderRadius: 18,
  justifyContent: "flex-start",
  gap: 12,

  background: "rgba(255,0,0,0.15)",
  color: "#fff",
});

const LogoSection = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginBottom: 40,
});

const LogoBox = styled(Box)({
  width: 52,
  height: 52,
  borderRadius: 18,

  background:
    "linear-gradient(135deg,#7bff9d,#00d084)",

  color: "#000",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  fontWeight: 800,
});

const Row = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
});

const PointsText = styled(Typography)({
  fontSize: 64,
  fontWeight: 900,
  marginTop: 20,
});

const QRContainer = styled(Box)({
  marginTop: 24,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
});

const QRPlaceholder = styled(Box)({
  width: 180,
  height: 180,
  borderRadius: 28,

  background:
    "linear-gradient(135deg,#ffffff,#d4ffe1)",

  color: "#000",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  fontWeight: 800,
  fontSize: 40,
});

const PrimaryButton = styled(Button)({
  marginTop: 20,
  borderRadius: 16,
  textTransform: "none",
  padding: "12px 22px",

  background:
    "linear-gradient(90deg,#38ef7d,#11998e)",
});

const ActivityCard = styled(Box)({
  background: "rgba(255,255,255,0.08)",
  borderRadius: 20,
  padding: 16,

  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const NewsBar = styled(Box)({
  margin: "0 28px 28px 28px",
  height: 70,

  borderRadius: 22,

  background:
    "linear-gradient(90deg,#0f2d1a,#184924)",

  display: "flex",
  alignItems: "center",
  gap: 18,

  padding: "0 22px",

  overflow: "hidden",
});

const NewsLabel = styled(Box)({
  background: "#7bff9d",
  color: "#000",

  padding: "8px 16px",
  borderRadius: 999,

  fontWeight: 800,
});

const ProfileSection = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 14,
});

const MobileBottomNav = styled(BottomNavigation)(({ theme }) => ({
  display: "none",

  [theme.breakpoints.down("lg")]: {
    display: "flex",

    position: "sticky",
    bottom: 0,

    background: "rgba(15,45,26,0.95)",

    backdropFilter: "blur(20px)",

    height: 80,
  },
}));