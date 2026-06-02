import React from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { user, tenant, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!tenant) {
    return <div>Cargando tenant...</div>;
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.logo}>{tenant.name}</h1>
          <div style={styles.userInfo}>
            <span style={styles.userName}>{user?.name}</span>
            <span style={styles.role}>{user?.role}</span>
            <button onClick={handleLogout} style={styles.logoutButton}>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.welcomeCard}>
          <h2>Bienvenido a {tenant.name}</h2>
          <p>Subdominio: <strong>{tenant.subdomain}</strong></p>
          <p>Estado: <strong style={{ color: tenant.status === 'active' ? '#10b981' : '#ef4444' }}>{tenant.status}</strong></p>
        </div>

        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <h3>📊 Analytics</h3>
            <p>Visualiza métricas y reportes de tu tenant</p>
          </div>
          <div style={styles.featureCard}>
            <h3>👥 Usuarios</h3>
            <p>Gestiona los usuarios de tu organización</p>
          </div>
          <div style={styles.featureCard}>
            <h3>⚙️ Configuración</h3>
            <p>Personaliza la configuración de tu tenant</p>
          </div>
          <div style={styles.featureCard}>
            <h3>📁 Recursos</h3>
            <p>Administra tus recursos y archivos</p>
          </div>
        </div>
      </main>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    background: '#f5f7fa',
  },
  header: {
    background: 'white',
    borderBottom: '1px solid #e1e1e1',
    padding: '16px 24px',
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#667eea',
    margin: 0,
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  userName: {
    fontSize: '14px',
    color: '#333',
    fontWeight: '500',
  },
  role: {
    fontSize: '12px',
    color: '#666',
    background: '#f0f0f0',
    padding: '4px 8px',
    borderRadius: '4px',
  },
  logoutButton: {
    padding: '8px 16px',
    background: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px 24px',
  },
  welcomeCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '32px',
    marginBottom: '32px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
  },
  featureCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'transform 0.2s',
  },
};

export default Dashboard;
