import React, { useState } from 'react';
import {
  Building2,
  Users,
  ShieldCheck,
  AlertTriangle,
  History,
  Plus,
  Send,
  ArrowRight,
  Clock,
  Mail,
  MessageCircle
} from 'lucide-react';
import { useCRM } from '../context/CRMContext';
import { QuickMessageModal } from '../components/Modals/QuickMessageModal';

export const DashboardView = ({ setActiveTab, openCompanyModal, openLicenseModal }) => {
  const {
    companies,
    contacts,
    licenses,
    attentions,
    getExpiringLicenses
  } = useCRM();

  const [isQuickMsgOpen, setIsQuickMsgOpen] = useState(false);
  const [selectedQuickTarget, setSelectedQuickTarget] = useState({});

  const expiringLicenses = getExpiringLicenses();

  const handleOpenQuickMsg = (companyId, contactId, licenseId) => {
    setSelectedQuickTarget({ companyId, contactId, licenseId });
    setIsQuickMsgOpen(true);
  };

  return (
    <div className="page-wrapper">
      {/* Banner de Bienvenida y Alerta Destacada */}
      <div
        style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          marginBottom: '1.75rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#332B23', fontWeight: 700 }}>
            Panel Principal del CRM
          </h1>
          <p style={{ color: '#7A6E60', fontSize: '0.95rem' }}>
            Supervisión de empresas, contactos, licencias activas y alertas de vencimiento a 30 días.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={openCompanyModal}>
            <Building2 size={18} />
            <span>Nueva Empresa</span>
          </button>
          <button className="btn btn-primary" onClick={openLicenseModal}>
            <Plus size={18} />
            <span>Registrar Licencia</span>
          </button>
        </div>
      </div>

      {/* Alerta Destacada a <30 días */}
      {expiringLicenses.length > 0 && (
        <div
          style={{
            backgroundColor: '#FFF5E5',
            border: '1px solid #FFE0B2',
            borderRadius: '16px',
            padding: '1.25rem 1.5rem',
            marginBottom: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            justify: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: '#FFE8C5',
                display: 'flex',
                alignItems: 'center',
                justify: 'center'
              }}
            >
              <AlertTriangle size={24} color="#B46C00" />
            </div>
            <div>
              <h4 style={{ color: '#8A5200', fontSize: '1.1rem', margin: 0, fontWeight: 700 }}>
                ¡Atención! Hay {expiringLicenses.length} licencia(s) próxima(s) a vencer (&le; 30 días)
              </h4>
              <p style={{ color: '#7A6E60', fontSize: '0.875rem', margin: '2px 0 0 0' }}>
                Todos los usuarios reciben esta alerta para gestionar la atención y renovación oportuna con el cliente.
              </p>
            </div>
          </div>

          <button
            className="btn btn-primary btn-sm"
            onClick={() => setActiveTab('alerts')}
            style={{ backgroundColor: '#B46C00', borderColor: '#8A5200' }}
          >
            <span>Ver Licencias por Vencer</span>
            <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* Grid de KPIs / Estadísticas */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem',
          marginBottom: '2rem'
        }}
      >
        <div className="card" style={statCardStyle}>
          <div style={statIconStyle('#F6EDDF', '#B8864E')}>
            <Building2 size={22} />
          </div>
          <div>
            <span style={statLabelStyle}>Total Empresas</span>
            <h2 style={statNumberStyle}>{companies.length}</h2>
          </div>
        </div>

        <div className="card" style={statCardStyle}>
          <div style={statIconStyle('#F6EDDF', '#B8864E')}>
            <Users size={22} />
          </div>
          <div>
            <span style={statLabelStyle}>Contactos Registrados</span>
            <h2 style={statNumberStyle}>{contacts.length}</h2>
          </div>
        </div>

        <div className="card" style={statCardStyle}>
          <div style={statIconStyle('#EAF4EC', '#2D6A3F')}>
            <ShieldCheck size={22} />
          </div>
          <div>
            <span style={statLabelStyle}>Licencias Activas</span>
            <h2 style={statNumberStyle}>{licenses.length}</h2>
          </div>
        </div>

        <div className="card" style={statCardStyle}>
          <div style={statIconStyle('#FDF0F0', '#B83232')}>
            <AlertTriangle size={22} />
          </div>
          <div>
            <span style={statLabelStyle}>Alerta Vencimientos (&le;30d)</span>
            <h2 style={{ ...statNumberStyle, color: expiringLicenses.length > 0 ? '#B83232' : '#332B23' }}>
              {expiringLicenses.length}
            </h2>
          </div>
        </div>
      </div>

      {/* Contenido en 2 columnas: Licencias próximas vs Atenciones Recientes */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '1.5rem' }}>
        {/* Licencias que requieren atención */}
        <div className="card">
          <div
            style={{
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid #E6DCCE'
            }}
          >
            <h3 style={{ fontSize: '1.1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={19} color="#B8864E" /> Licencias con Vencimiento Cercano
            </h3>
            <button
              onClick={() => setActiveTab('licenses')}
              style={{ background: 'none', border: 'none', color: '#B8864E', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}
            >
              Ver todas &rarr;
            </button>
          </div>

          {expiringLicenses.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#7A6E60' }}>
              No hay licencias que me queden menos de 30 días para vencer. ¡Todo al día!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {expiringLicenses.slice(0, 4).map((lic) => (
                <div
                  key={lic.id}
                  style={{
                    backgroundColor: '#F9F5EF',
                    border: '1px solid #E6DCCE',
                    borderRadius: '12px',
                    padding: '0.9rem 1.1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between',
                    gap: '1rem'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, color: '#332B23', fontSize: '0.95rem' }}>
                      {lic.productName}
                    </div>
                    <div style={{ fontSize: '0.825rem', color: '#7A6E60', marginTop: '2px' }}>
                      {lic.company?.name || 'Empresa'} | Vence el <strong>{lic.endDate}</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span
                      className={`badge ${
                        lic.daysRemaining <= 10 ? 'badge-danger' : 'badge-warning'
                      }`}
                    >
                      {lic.daysRemaining <= 0 ? '¡Vencida!' : `${lic.daysRemaining} días`}
                    </span>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleOpenQuickMsg(lic.companyId, null, lic.id)}
                      title="Contactar al cliente"
                    >
                      <Send size={14} />
                      <span>Contactar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Registro de Atenciones Recientes */}
        <div className="card">
          <div
            style={{
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid #E6DCCE'
            }}
          >
            <h3 style={{ fontSize: '1.1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <History size={19} color="#B8864E" /> Últimas Atenciones
            </h3>
            <button
              onClick={() => setActiveTab('attentions')}
              style={{ background: 'none', border: 'none', color: '#B8864E', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}
            >
              Ver bitácora &rarr;
            </button>
          </div>

          {attentions.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#7A6E60' }}>
              Aún no hay atenciones registradas.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {attentions.slice(0, 4).map((att) => {
                const comp = companies.find((c) => c.id === att.companyId);
                const isWa = att.channel.includes('WhatsApp');
                return (
                  <div
                    key={att.id}
                    style={{
                      padding: '0.75rem 0.9rem',
                      borderRadius: '10px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E6DCCE',
                      fontSize: '0.85rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                      <span style={{ fontWeight: 600, color: '#332B23' }}>
                        {comp?.name || 'Cliente'}
                      </span>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          color: isWa ? '#1DA851' : '#0078D4',
                          fontWeight: 600,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        {isWa ? <MessageCircle size={13} /> : <Mail size={13} />}
                        {att.channel}
                      </span>
                    </div>
                    <div style={{ color: '#7A6E60', fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                      Por: <strong>{att.userName}</strong> el {new Date(att.date).toLocaleString('es-CL')}
                    </div>
                    <div style={{ color: '#4A4035', fontStyle: 'italic', fontSize: '0.8rem' }}>
                      "{att.notes}"
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <QuickMessageModal
        isOpen={isQuickMsgOpen}
        onClose={() => setIsQuickMsgOpen(false)}
        initialCompanyId={selectedQuickTarget.companyId}
        initialContactId={selectedQuickTarget.contactId}
        initialLicenseId={selectedQuickTarget.licenseId}
      />
    </div>
  );
};

const statCardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  padding: '1.25rem'
};

const statIconStyle = (bg, color) => ({
  width: '50px',
  height: '50px',
  borderRadius: '14px',
  backgroundColor: bg,
  color: color,
  display: 'flex',
  alignItems: 'center',
  justify: 'center',
  flexShrink: 0
});

const statLabelStyle = {
  fontSize: '0.825rem',
  color: '#7A6E60',
  fontWeight: 500,
  display: 'block'
};

const statNumberStyle = {
  fontSize: '1.5rem',
  fontWeight: 700,
  color: '#332B23',
  margin: 0,
  lineHeight: 1.1
};
