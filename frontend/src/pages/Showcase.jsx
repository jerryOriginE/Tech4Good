import { useState } from "react";

const QRIcon = () => (
  <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="32" height="32" rx="4" stroke="#2d6a2d" strokeWidth="4" fill="none"/>
    <rect x="12" y="12" width="16" height="16" rx="2" fill="#2d6a2d"/>
    <rect x="54" y="4" width="32" height="32" rx="4" stroke="#2d6a2d" strokeWidth="4" fill="none"/>
    <rect x="62" y="12" width="16" height="16" rx="2" fill="#2d6a2d"/>
    <rect x="4" y="54" width="32" height="32" rx="4" stroke="#2d6a2d" strokeWidth="4" fill="none"/>
    <rect x="12" y="62" width="16" height="16" rx="2" fill="#2d6a2d"/>
    <rect x="54" y="54" width="14" height="14" rx="2" fill="#2d6a2d"/>
    <rect x="72" y="54" width="14" height="14" rx="2" fill="#2d6a2d"/>
    <rect x="54" y="72" width="14" height="14" rx="2" fill="#2d6a2d"/>
    <rect x="72" y="72" width="14" height="14" rx="2" fill="#2d6a2d"/>
  </svg>
);

const ARSLogo = () => (
  <div style={{
    width: 48, height: 48, borderRadius: "50%",
    background: "#4a9e4a", display: "flex", alignItems: "center", justifyContent: "center",
    color: "white", fontWeight: "bold", fontSize: 13, letterSpacing: 1,
    flexDirection: "column", lineHeight: 1.1
  }}>
    <span>ARS</span>
  </div>
);

const BellIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4a9e4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a9e4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2d6a2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const ActivityIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7a4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>
);

const SettingsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4a7a4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);

const RouteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2d6a2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>
  </svg>
);

const CampaignIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2d6a2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>
);

const ReportIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2d6a2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2d6a2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

export default function ARSDashboard() {
  const [activeNav, setActiveNav] = useState("Inicio");

  const navItems = [
    { label: "Inicio", icon: <HomeIcon /> },
    { label: "Actividad", icon: <ActivityIcon /> },
    { label: "Ajustes", icon: <SettingsIcon /> },
  ];

  const news = [
    {
      text: "Nueva ruta de recolección disponible en tu zona",
      time: "Hoy · 09:14am",
      tag: "Ruta",
      icon: <RouteIcon />,
    },
    {
      text: "Campaña de reciclaje electrónico: lleva tus residuos este fin de semana",
      time: "Ayer · 03:30pm",
      tag: "Campaña",
      icon: <CampaignIcon />,
    },
    {
      text: "Tu actividad del mes: 12 kg de residuos procesados correctamente",
      time: "Mayo26 · 11:00am",
      tag: "Informe",
      icon: <ReportIcon />,
    },
  ];

  return (
    <div style={{
      display: "flex", minHeight: "100vh", fontFamily: "'Inter', 'Segoe UI', sans-serif",
      background: "#f0f7ee", fontSize: 14
    }}>
      {/* Sidebar */}
      <aside style={{
        width: 200, background: "#c8e6c8", display: "flex", flexDirection: "column",
        padding: "24px 0 24px 0", minHeight: "100vh", flexShrink: 0
      }}>
        {/* Logo */}
        <div style={{ padding: "0 20px 32px 20px" }}>
          <ARSLogo />
        </div>

        {/* Nav Items */}
        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 20px", border: "none", cursor: "pointer",
                background: activeNav === label ? "#b2d8b2" : "transparent",
                borderRadius: activeNav === label ? "0 20px 20px 0" : 0,
                color: "#2d6a2d", fontWeight: activeNav === label ? 700 : 500,
                fontSize: 15, textAlign: "left", transition: "background 0.15s",
                marginRight: activeNav === label ? 0 : 0,
              }}
            >
              {icon}
              {label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", background: "#f0f7ee" }}>
        {/* Top bar */}
        <header style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 32px", background: "#f0f7ee"
        }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#222" }}>
              ¡Hola, <span style={{ color: "#4a9e4a" }}>*usuario*</span>!
            </div>
            <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>
              Sábado, 30 de mayo · Bienvenido de regreso
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Bell */}
            <div style={{
              width: 38, height: 38, borderRadius: "50%", border: "1.5px solid #b2d8b2",
              background: "white", display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer"
            }}>
              <BellIcon />
            </div>
            {/* User chip */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "white", border: "1.5px solid #b2d8b2",
              borderRadius: 20, padding: "6px 14px 6px 8px", cursor: "pointer"
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%", background: "#e8f5e8",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <UserIcon />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>*usuario*</div>
                <div style={{ fontSize: 11, color: "#888" }}>Nivel xxxx</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div style={{ padding: "0 32px 32px 32px", flex: 1 }}>
          {/* Top cards row */}
          <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
            {/* Points card */}
            <div style={{
              flex: 1, background: "white", borderRadius: 16, padding: "24px 28px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#888", letterSpacing: 1, textTransform: "uppercase" }}>
                  Puntos obtenidos
                </div>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, border: "1.5px solid #b2d8b2",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "#f6fbf6"
                }}>
                  <InfoIcon />
                </div>
              </div>

              <div style={{ fontSize: 44, fontWeight: 800, color: "#111", margin: "16px 0 12px" }}>
                9,800
              </div>

              {/* Progress bar */}
              <div style={{ position: "relative", marginBottom: 6 }}>
                <div style={{
                  height: 7, background: "#e0f0e0", borderRadius: 99, overflow: "hidden"
                }}>
                  <div style={{
                    width: "98%", height: "100%", background: "#2d6a2d", borderRadius: 99
                  }} />
                </div>
                <span style={{
                  position: "absolute", right: 0, top: -18,
                  fontSize: 11, color: "#4a9e4a", fontWeight: 600
                }}>98%</span>
              </div>

              <div style={{ fontSize: 11, color: "#aaa", marginTop: 8 }}>puntos totales</div>
              <div style={{ fontSize: 12, color: "#4a9e4a", marginTop: 4, fontWeight: 500 }}>
                200 pts al siguiente nivel
              </div>
            </div>

            {/* QR card */}
            <div style={{
              width: 320, background: "white", borderRadius: 16, padding: "24px 28px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              display: "flex", flexDirection: "column", alignItems: "flex-start"
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#888", letterSpacing: 1, textTransform: "uppercase", marginBottom: 16 }}>
                Mi código QR
              </div>
              <div style={{
                background: "#f0f7ee", borderRadius: 16, padding: 20,
                display: "flex", alignItems: "center", justifyContent: "center",
                width: "100%", boxSizing: "border-box"
              }}>
                <QRIcon />
              </div>
              <div style={{ textAlign: "center", width: "100%", marginTop: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>Código de identificación</div>
                <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Escanea para registrar actividad</div>
              </div>
            </div>
          </div>

          {/* News card */}
          <div style={{
            background: "white", borderRadius: 16, padding: "24px 28px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#888", letterSpacing: 1, textTransform: "uppercase" }}>
                Noticias y actualizaciones
              </div>
              <span style={{
                background: "#e8f5e8", color: "#2d6a2d", borderRadius: 20,
                padding: "4px 12px", fontSize: 12, fontWeight: 600
              }}>3 nuevas</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {news.map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 0",
                  borderBottom: i < news.length - 1 ? "1px solid #f0f7ee" : "none"
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span style={{
                      width: 9, height: 9, borderRadius: "50%", background: "#4a9e4a",
                      flexShrink: 0, marginTop: 5
                    }} />
                    <div>
                      <div style={{ fontSize: 14, color: "#222", fontWeight: 500 }}>{item.text}</div>
                      <div style={{ fontSize: 12, color: "#4a9e4a", marginTop: 3 }}>{item.time}</div>
                    </div>
                  </div>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 5,
                    border: "1.5px solid #b2d8b2", borderRadius: 20,
                    padding: "4px 12px", fontSize: 12, color: "#2d6a2d",
                    fontWeight: 500, whiteSpace: "nowrap", marginLeft: 16,
                    background: "white"
                  }}>
                    {item.icon}
                    {item.tag}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
