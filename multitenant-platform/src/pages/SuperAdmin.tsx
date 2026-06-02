import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import type { Tenant } from '../types';

const SuperAdmin: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [tenants, setTenants] = useState<Tenant[]>([
    {
      id: '1',
      name: 'Empresa ABC',
      subdomain: 'abc',
      status: 'active',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Startup XYZ',
      subdomain: 'xyz',
      status: 'active',
      createdAt: new Date('2024-02-20'),
      updatedAt: new Date(),
    },
    {
      id: '3',
      name: 'Demo Corp',
      subdomain: 'demo',
      status: 'suspended',
      createdAt: new Date('2024-03-10'),
      updatedAt: new Date(),
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTenant, setNewTenant] = useState({ name: '', subdomain: '' });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateTenant = (e: React.FormEvent) => {
    e.preventDefault();
    const tenant: Tenant = {
      id: String(tenants.length + 1),
      name: newTenant.name,
      subdomain: newTenant.subdomain.toLowerCase().replace(/\s/g, '-'),
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTenants([...tenants, tenant]);
    setNewTenant({ name: '', subdomain: '' });
    setShowCreateModal(false);
  };

  const toggleTenantStatus = (id: string) => {
    setTenants(tenants.map(t => 
      t.id === id 
        ? { ...t, status: t.status === 'active' ? 'suspended' : 'active', updatedAt: new Date() }
        : t
    ));
  };

  const deleteTenant = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este tenant?')) {
      setTenants(tenants.filter(t => t.id !== id));
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div>
            <h1 style={styles.logo}>🏢 Super Admin</h1>
            <p style={styles.subtitle}>Gestión de Tenants</p>
          </div>
          <div style={styles.userInfo}>
            <span style={styles.userName}>{user?.name}</span>
            <span style={styles.roleBadge}>Super Admin</span>
            <button onClick={handleLogout} style={styles.logoutButton}>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3>{tenants.length}</h3>
            <p>Total Tenants</p>
          </div>
          <div style={{...styles.statCard, background: '#ecfdf5'}}>
            <h3 style={{color: '#10b981'}}>{tenants.filter(t => t.status === 'active').length}</h3>
            <p>Activos</p>
          </div>
          <div style={{...styles.statCard, background: '#fef2f2'}}>
            <h3 style={{color: '#ef4444'}}>{tenants.filter(t => t.status === 'suspended').length}</h3>
            <p>Suspendidos</p>
          </div>
        </div>

        <div style={styles.actionsBar}>
          <h2 style={styles.sectionTitle}>Tenants Registrados</h2>
          <button 
            onClick={() => setShowCreateModal(true)}
            style={styles.createButton}
          >
            + Nuevo Tenant
          </button>
        </div>

        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Nombre</th>
                <th style={styles.th}>Subdominio</th>
                <th style={styles.th}>Estado</th>
                <th style={styles.th}>Fecha Creación</th>
                <th style={styles.th}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((tenant) => (
                <tr key={tenant.id} style={styles.tr}>
                  <td style={styles.td}>{tenant.name}</td>
                  <td style={styles.td}>
                    <code style={styles.subdomain}>{tenant.subdomain}.tudominio.com</code>
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.statusBadge,
                      background: tenant.status === 'active' ? '#ecfdf5' : '#fef2f2',
                      color: tenant.status === 'active' ? '#10b981' : '#ef4444',
                    }}>
                      {tenant.status}
                    </span>
                  </td>
                  <td style={styles.td}>{tenant.createdAt.toLocaleDateString()}</td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <button 
                        onClick={() => toggleTenantStatus(tenant.id)}
                        style={styles.actionButton}
                        title={tenant.status === 'active' ? 'Suspender' : 'Activar'}
                      >
                        {tenant.status === 'active' ? '⏸️' : '▶️'}
                      </button>
                      <button 
                        onClick={() => window.open(`http://${tenant.subdomain}.localhost:5173`, '_blank')}
                        style={styles.actionButton}
                        title="Visitar"
                      >
                        🔗
                      </button>
                      <button 
                        onClick={() => deleteTenant(tenant.id)}
                        style={{...styles.actionButton, color: '#ef4444'}}
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {showCreateModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Crear Nuevo Tenant</h2>
            <form onSubmit={handleCreateTenant} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Nombre del Tenant</label>
                <input
                  type="text"
                  value={newTenant.name}
                  onChange={(e) => setNewTenant({...newTenant, name: e.target.value})}
                  style={styles.input}
                  placeholder="Ej: Mi Empresa"
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Subdominio</label>
                <input
                  type="text"
                  value={newTenant.subdomain}
                  onChange={(e) => setNewTenant({...newTenant, subdomain: e.target.value})}
                  style={styles.input}
                  placeholder="ej: mi-empresa"
                  required
                />
              </div>
              <div style={styles.modalActions}>
                <button 
                  type="button" 
                  onClick={() => setShowCreateModal(false)}
                  style={styles.cancelButton}
                >
                  Cancelar
                </button>
                <button type="submit" style={styles.submitButton}>
                  Crear Tenant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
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
    padding: '20px 24px',
  },
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#667eea',
    margin: 0,
  },
  subtitle: {
    fontSize: '14px',
    color: '#666',
    margin: '4px 0 0 0',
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
  roleBadge: {
    fontSize: '12px',
    color: '#667eea',
    background: '#ede9fe',
    padding: '4px 12px',
    borderRadius: '12px',
    fontWeight: '600',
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
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '32px 24px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
    marginBottom: '32px',
  },
  statCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  actionsBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
    margin: 0,
  },
  createButton: {
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
  tableContainer: {
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '16px',
    background: '#f8f9fa',
    borderBottom: '2px solid #e1e1e1',
    fontSize: '13px',
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
  },
  tr: {
    borderBottom: '1px solid #e1e1e1',
  },
  td: {
    padding: '16px',
    fontSize: '14px',
    color: '#333',
  },
  subdomain: {
    background: '#f0f0f0',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '13px',
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  actionButton: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    padding: '4px',
    borderRadius: '4px',
    transition: 'background 0.2s',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: 'white',
    borderRadius: '12px',
    padding: '32px',
    width: '100%',
    maxWidth: '500px',
  },
  modalTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '24px',
    margin: '0 0 24px 0',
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
    outline: 'none',
  },
  modalActions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    marginTop: '24px',
  },
  cancelButton: {
    padding: '10px 20px',
    background: '#f0f0f0',
    color: '#666',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  submitButton: {
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
};

export default SuperAdmin;
