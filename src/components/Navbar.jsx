import React, { useState } from 'react';
import { LogOut, Bell, Shield, User, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCRM } from '../context/CRMContext';
import { AutoEmailAlertModal } from './Modals/AutoEmailAlertModal';

export const Navbar = ({ setActiveTab }) => {
  const { currentUser, logout, isAdmin } = useAuth();
  const { getExpiringLicenses } = useCRM();

  const [isAutoEmailModalOpen, setIsAutoEmailModalOpen] = useState(false);

  const expiringList = getExpiringLicenses();
  const count = expiringList.length;

  return (
    <header style={headerStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h3 style={{ fontSize: '1.15rem', color: '#332B23', fontWeight: 600, fontFamily: 'Outfit, sans-serif' }}>
          Gestión CRM Beige
        </h3>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* BOTÓN ALERTA CORREO INTERNO DE USUARIOS */}
        {count > 0 && (
          <button
            onClick={() => setIsAutoEmailModalOpen(true)}
            className="btn btn-secondary btn-sm"
            style={{
              backgroundColor: '#FFF5E5',
              borderColor: '#FFE0B2',
              color: '#B46C00',
              fontWeight: 600,
              gap: '0.4rem'
            }}
            title="Enviar alerta automática por correo a todos los usuarios del CRM"
          >
            <Mail size={15} color="#B46C00" />
            <span>Notificar Correo ({count})</span>
          </button>
        )}

        {/* Notificaciones de Licencias */}
        <button
          onClick={() => setActiveTab('alerts')}
          style={{
            position: 'relative',
            background: count > 0 ? '#FFF5E5' : '#F4ECE1',
            border: count > 0 ? '1px solid #FFE0B2' : '1px solid #E6DCCE',
            padding: '0.55rem',
            borderRadius: '10px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            transition: 'all 0.2s ease'
          }}
          title={count > 0 ? `${count} licencias por vencer en menos de 30 días` : 'Sin alertas de vencimiento'}
        >
          <Bell size={19} color={count > 0 ? '#B46C00' : '#7A6E60'} />
          {count > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                backgroundColor: '#B83232',
                color: 'white',
                fontSize: '0.7rem',
                fontWeight: 700,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justify: 'center'
              }}
            >
              {count}
            </span>
          )}
        </button>

        {/* Perfil del Usuario actual */}
        <div style={userBadgeStyle}>
          <div style={avatarStyle}>
            {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : <User size={16} />}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#332B23', lineHeight: 1.2 }}>
              {currentUser?.name || 'Usuario CRM'}
            </span>
            <span style={{ fontSize: '0.725rem', color: '#7A6E60', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {isAdmin ? (
                <>
                  <Shield size={12} color="#B8864E" /> Administrador
                </>
              ) : (
                'Operador'
              )}
            </span>
          </div>
        </div>

        {/* Botón Logout */}
        <button
          onClick={logout}
          className="btn btn-secondary btn-sm"
          style={{ gap: '0.35rem', color: '#B83232', borderColor: '#F8CECE' }}
          title="Cerrar sesión"
        >
          <LogOut size={16} />
          <span>Salir</span>
        </button>
      </div>

      <AutoEmailAlertModal
        isOpen={isAutoEmailModalOpen}
        onClose={() => setIsAutoEmailModalOpen(false)}
      />
    </header>
  );
};

const headerStyle = {
  height: '70px',
  backgroundColor: '#FFFFFF',
  borderBottom: '1px solid #E6DCCE',
  display: 'flex',
  alignItems: 'center',
  justify: 'space-between',
  padding: '0 2rem',
  position: 'sticky',
  top: 0,
  zIndex: 100
};

const userBadgeStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.65rem',
  backgroundColor: '#F9F5EF',
  padding: '0.4rem 0.8rem 0.4rem 0.5rem',
  borderRadius: '12px',
  border: '1px solid #E6DCCE'
};

const avatarStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '8px',
  backgroundColor: '#B8864E',
  color: 'white',
  fontWeight: 700,
  fontSize: '0.9rem',
  display: 'flex',
  alignItems: 'center',
  justify: 'center'
};
