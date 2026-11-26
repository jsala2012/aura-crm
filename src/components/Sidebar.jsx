import React from 'react';
import {
  LayoutDashboard,
  Building2,
  Users,
  ShieldCheck,
  Package,
  MessageSquare,
  History,
  UserCheck,
  AlertTriangle,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCRM } from '../context/CRMContext';

export const Sidebar = ({ activeTab, setActiveTab }) => {
  const { isAdmin } = useAuth();
  const { getExpiringLicenses } = useCRM();

  const expiringCount = getExpiringLicenses().length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard General', icon: LayoutDashboard },
    {
      id: 'alerts',
      label: 'Alertas & Búsqueda',
      icon: AlertTriangle,
      badge: expiringCount > 0 ? expiringCount : null
    },
    { id: 'products', label: 'Catálogo de Productos', icon: Package },
    { id: 'licenses', label: 'Licencias Vendidas', icon: ShieldCheck },
    { id: 'companies', label: 'Empresas (Clientes)', icon: Building2 },
    { id: 'contacts', label: 'Contactos', icon: Users },
    { id: 'templates', label: 'Mensajes Automáticos', icon: MessageSquare },
    { id: 'attentions', label: 'Registro de Atenciones', icon: History }
  ];

  if (isAdmin) {
    navItems.push({ id: 'users', label: 'Usuarios & Permisos', icon: UserCheck });
  }

  return (
    <aside style={sidebarStyle}>
      <div style={brandContainerStyle}>
        <div style={logoIconStyle}>
          <Sparkles size={22} color="#B8864E" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.2rem', color: '#332B23', fontWeight: 700, margin: 0, fontFamily: 'Outfit, sans-serif' }}>
            AURA <span style={{ color: '#B8864E' }}>CRM</span>
          </h2>
          <span style={{ fontSize: '0.725rem', color: '#7A6E60', fontWeight: 500 }}>
            Licencias & Clientes
          </span>
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justify: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: isActive ? '#E6DCCE' : 'transparent',
                color: isActive ? '#332B23' : '#6A5E50',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.925rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textAlign: 'left',
                width: '100%'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Icon size={19} color={isActive ? '#B8864E' : '#8A7B6B'} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && item.badge !== null && (
                <span
                  style={{
                    backgroundColor: '#B83232',
                    color: 'white',
                    fontSize: '0.725rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '12px',
                    lineHeight: 1
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={footerBoxStyle}>
        <span style={{ fontSize: '0.75rem', color: '#7A6E60', display: 'block', marginBottom: '0.2rem' }}>
          Sistema CRM v2.5 Beige Luxe
        </span>
        <span style={{ fontSize: '0.7rem', color: '#9E9080' }}>
          Filtro mensual & Catálogo Base
        </span>
      </div>
    </aside>
  );
};

const sidebarStyle = {
  width: '260px',
  backgroundColor: '#F4ECE1',
  borderRight: '1px solid #E6DCCE',
  display: 'flex',
  flexDirection: 'column',
  padding: '1.25rem 1rem',
  height: '100vh',
  position: 'sticky',
  top: 0,
  flexShrink: 0
};

const brandContainerStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  padding: '0.5rem 0.5rem 1.5rem 0.5rem',
  borderBottom: '1px solid #E6DCCE',
  marginBottom: '1.25rem'
};

const logoIconStyle = {
  width: '38px',
  height: '38px',
  borderRadius: '10px',
  backgroundColor: '#F6EDDF',
  border: '1px solid #E8D5BF',
  display: 'flex',
  alignItems: 'center',
  justify: 'center'
};

const footerBoxStyle = {
  marginTop: 'auto',
  padding: '1rem',
  backgroundColor: '#FAF6F0',
  borderRadius: '12px',
  border: '1px solid #E6DCCE',
  textAlign: 'center'
};
