import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'superadmin' | 'tenant_admin' | 'user'>('tenant_admin');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication - in real app, call your API
    const mockUser = {
      id: 'user-1',
      email,
      name: email.split('@')[0],
      role,
      tenantId: role === 'superadmin' ? undefined : 'tenant-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const mockTenant = role === 'superadmin' ? null : {
      id: 'tenant-1',
      name: 'Demo Tenant',
      subdomain: 'demo',
      status: 'active' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    login(mockUser, mockTenant);
    
    // Redirect based on role
    if (role === 'superadmin') {
      navigate('/superadmin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Multitenant Platform</h1>
        <h2 style={styles.subtitle}>Iniciar Sesión</h2>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              placeholder="usuario@ejemplo.com"
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              placeholder="••••••••"
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Rol</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              style={styles.select}
            >
              <option value="superadmin">Super Administrador</option>
              <option value="tenant_admin">Administrador Tenant</option>
              <option value="user">Usuario</option>
            </select>
          </div>

          <button type="submit" style={styles.button}>
            Ingresar
          </button>
        </form>

        <div style={styles.demoInfo}>
          <p><strong>Demo:</strong></p>
          <ul style={styles.demoList}>
            <li>Superadmin: usa cualquier email y selecciona "Super Administrador"</li>
            <li>Tenant Admin: usa cualquier email y selecciona "Administrador Tenant"</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    width: '100%',
    maxWidth: '450px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '30px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#555',
  },
  input: {
    padding: '12px 16px',
    border: '2px solid #e1e1e1',
    borderRadius: '8px',
    fontSize: '16px',
    transition: 'border-color 0.2s',
    outline: 'none',
  },
  select: {
    padding: '12px 16px',
    border: '2px solid #e1e1e1',
    borderRadius: '8px',
    fontSize: '16px',
    background: 'white',
    cursor: 'pointer',
  },
  button: {
    padding: '14px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'transform 0.2s',
  },
  demoInfo: {
    marginTop: '30px',
    padding: '20px',
    background: '#f8f9fa',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#666',
  },
  demoList: {
    margin: '10px 0 0 0',
    paddingLeft: '20px',
  },
};

export default Login;
