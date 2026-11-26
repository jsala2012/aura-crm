import React, { useState } from 'react';
import { AlertTriangle, Send, ShieldCheck, Mail, MessageCircle, Search, Filter, Calendar, BellRing, RefreshCw, Ban } from 'lucide-react';
import { useCRM } from '../context/CRMContext';
import { QuickMessageModal } from '../components/Modals/QuickMessageModal';
import { AutoEmailAlertModal } from '../components/Modals/AutoEmailAlertModal';
import { RenewCancelModal } from '../components/Modals/RenewCancelModal';

export const AlertsView = () => {
  const { licenses, companies, contacts, getDaysRemaining, getExpiringLicenses } = useCRM();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterScope, setFilterScope] = useState('30DAYS');
  const [filterMonth, setFilterMonth] = useState('ALL');
  const [filterYear, setFilterYear] = useState('ALL');

  const [isQuickMsgOpen, setIsQuickMsgOpen] = useState(false);
  const [selectedQuickTarget, setSelectedQuickTarget] = useState({});
  const [isAutoEmailModalOpen, setIsAutoEmailModalOpen] = useState(false);

  // Modal de Renovación / Cancelación
  const [isRenewCancelModalOpen, setIsRenewCancelModalOpen] = useState(false);
  const [targetRenewCancelLicense, setTargetRenewCancelLicense] = useState(null);
  const [renewCancelMode, setRenewCancelMode] = useState('RENEW');

  const monthNames = [
    { value: '01', label: 'Enero' },
    { value: '02', label: 'Febrero' },
    { value: '03', label: 'Marzo' },
    { value: '04', label: 'Abril' },
    { value: '05', label: 'Mayo' },
    { value: '06', label: 'Junio' },
    { value: '07', label: 'Julio' },
    { value: '08', label: 'Agosto' },
    { value: '09', label: 'Septiembre' },
    { value: '10', label: 'Octubre' },
    { value: '11', label: 'Noviembre' },
    { value: '12', label: 'Diciembre' }
  ];

  const availableYears = Array.from(
    new Set(
      licenses.map((lic) => {
        if (!lic.endDate) return '2026';
        return lic.endDate.split('-')[0];
      })
    )
  ).sort();

  const expiringList = getExpiringLicenses();

  const filteredLicenses = licenses
    .map((lic) => {
      const days = getDaysRemaining(lic.endDate);
      const company = companies.find((c) => c.id === lic.companyId);
      const companyContacts = contacts.filter((ct) => ct.companyId === lic.companyId);
      return {
        ...lic,
        daysRemaining: days,
        company,
        contacts: companyContacts
      };
    })
    .filter((lic) => {
      if (filterScope === '30DAYS' && lic.daysRemaining > 30) return false;
      if (filterScope === 'VIGENT' && lic.daysRemaining <= 0) return false;
      if (filterScope === 'EXPIRED' && lic.daysRemaining > 0) return false;

      if (filterMonth !== 'ALL') {
        if (!lic.endDate) return false;
        const licMonth = lic.endDate.split('-')[1];
        if (licMonth !== filterMonth) return false;
      }

      if (filterYear !== 'ALL') {
        if (!lic.endDate) return false;
        const licYear = lic.endDate.split('-')[0];
        if (licYear !== filterYear) return false;
      }

      if (searchTerm.trim()) {
        const search = searchTerm.toLowerCase();
        const compName = lic.company?.name ? lic.company.name.toLowerCase() : '';
        const compRut = lic.company?.rut ? lic.company.rut.toLowerCase() : '';
        const prodName = lic.productName ? lic.productName.toLowerCase() : '';
        const notes = lic.notes ? lic.notes.toLowerCase() : '';

        return (
          compName.includes(search) ||
          compRut.includes(search) ||
          prodName.includes(search) ||
          notes.includes(search)
        );
      }

      return true;
    })
    .sort((a, b) => a.daysRemaining - b.daysRemaining);

  const handleOpenMsg = (companyId, licenseId) => {
    setSelectedQuickTarget({ companyId, licenseId });
    setIsQuickMsgOpen(true);
  };

  const handleOpenRenew = (lic) => {
    setTargetRenewCancelLicense(lic);
    setRenewCancelMode('RENEW');
    setIsRenewCancelModalOpen(true);
  };

  const handleOpenCancel = (lic) => {
    setTargetRenewCancelLicense(lic);
    setRenewCancelMode('CANCEL');
    setIsRenewCancelModalOpen(true);
  };

  return (
    <div className="page-wrapper">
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              backgroundColor: '#FFF5E5',
              border: '1px solid #FFE0B2',
              display: 'flex',
              alignItems: 'center',
              justify: 'center'
            }}
          >
            <AlertTriangle size={24} color="#B46C00" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.6rem', color: '#332B23', fontWeight: 700, margin: 0 }}>
              Panel de Seguimiento & Filtros de Vencimientos
            </h1>
            <p style={{ color: '#7A6E60', fontSize: '0.9rem', margin: 0 }}>
              Filtra licencias por mes (ej. Julio, Diciembre), renovaciones o cancelaciones de 1-clic con envío automático.
            </p>
          </div>
        </div>

        <button
          className="btn btn-outlook"
          onClick={() => setIsAutoEmailModalOpen(true)}
          style={{ gap: '0.5rem' }}
        >
          <BellRing size={18} />
          <span>Enviar Alerta por Correo a Usuarios ({expiringList.length})</span>
        </button>
      </div>

      {expiringList.length > 0 && (
        <div
          style={{
            backgroundColor: '#F6EDDF',
            border: '1px solid #E8D5BF',
            borderRadius: '12px',
            padding: '1rem 1.25rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justify: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Mail size={20} color="#B8864E" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.9rem', color: '#4A4035' }}>
              <strong>Notificaciones Automáticas Internas por Correo:</strong> Hay <strong>{expiringList.length}</strong> licencia(s) por vencer en menos de 30 días. Puedes disparar el envío automático de informe a los correos de todos los usuarios registrados del CRM.
            </div>
          </div>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setIsAutoEmailModalOpen(true)}
            style={{ fontWeight: 600, color: '#B8864E' }}
          >
            Notificar a Usuarios del CRM
          </button>
        </div>
      )}

      {/* PANEL DE BÚSQUEDA Y FILTROS AMPLIADO */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} color="#9E9080" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.75rem' }}
              placeholder="Buscar por Empresa, RUT, Producto o Notas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Filter size={14} color="#B8864E" /> Estado de la Licencia
              </label>
              <select
                className="form-select"
                value={filterScope}
                onChange={(e) => setFilterScope(e.target.value)}
              >
                <option value="30DAYS">⚠️ Próximas a vencer (&le; 30 días)</option>
                <option value="VIGENT">✅ Licencias Vigentes (Activas)</option>
                <option value="EXPIRED">❌ Licencias Vencidas</option>
                <option value="ALL">🌐 Todas las Licencias (Sin filtro)</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Calendar size={14} color="#B8864E" /> Mes de Vencimiento
              </label>
              <select
                className="form-select"
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
              >
                <option value="ALL">-- Todos los Meses --</option>
                {monthNames.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Calendar size={14} color="#B8864E" /> Año de Vencimiento
              </label>
              <select
                className="form-select"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
              >
                <option value="ALL">-- Todos los Años --</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    Año {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid #E6DCCE', fontSize: '0.85rem' }}>
            <span style={{ color: '#7A6E60' }}>
              Se encontraron <strong>{filteredLicenses.length}</strong> licencias según los criterios seleccionados.
            </span>
            {(filterMonth !== 'ALL' || filterYear !== 'ALL' || filterScope !== '30DAYS' || searchTerm) && (
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setSearchTerm('');
                  setFilterScope('30DAYS');
                  setFilterMonth('ALL');
                  setFilterYear('ALL');
                }}
                style={{ fontSize: '0.775rem' }}
              >
                Limpiar Filtros
              </button>
            )}
          </div>
        </div>
      </div>

      {/* RESULTADOS FILTRADOS */}
      {filteredLicenses.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <ShieldCheck size={48} color="#5A8F69" style={{ marginBottom: '1rem' }} />
          <h3 style={{ color: '#2D6A3F', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
            No hay licencias que coincidan con la búsqueda
          </h3>
          <p style={{ color: '#7A6E60', maxWidth: '500px', margin: '0 auto', fontSize: '0.9rem' }}>
            Intenta cambiar el mes de vencimiento o los criterios seleccionados en el panel superior.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredLicenses.map((lic) => {
            const days = lic.daysRemaining;
            const isDanger = days <= 10;
            const isWarning = days > 10 && days <= 30;

            return (
              <div
                key={lic.id}
                className="card"
                style={{
                  borderLeft: `5px solid ${
                    days <= 0 ? '#B83232' : isDanger ? '#B83232' : isWarning ? '#B46C00' : '#2D6A3F'
                  }`,
                  backgroundColor: '#FFFFFF'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justify: 'space-between',
                    gap: '1.5rem',
                    flexWrap: 'wrap'
                  }}
                >
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                      <h3 style={{ fontSize: '1.2rem', color: '#332B23', margin: 0 }}>
                        {lic.productName}
                      </h3>
                      <span
                        className={`badge ${
                          days <= 0 ? 'badge-danger' : isWarning || isDanger ? 'badge-warning' : 'badge-success'
                        }`}
                      >
                        {days <= 0
                          ? 'VENCIDA'
                          : days <= 30
                          ? `Vence en ${days} días`
                          : `${days} días vigentes`}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.925rem', color: '#4A4035', marginBottom: '0.5rem' }}>
                      <strong>Empresa:</strong> {lic.company?.name || 'Cliente'} (RUT: {lic.company?.rut || 'N/A'}) | Cantidad: <strong>{lic.quantity || 1} unidades</strong>
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: '#7A6E60', flexWrap: 'wrap' }}>
                      <span>Fecha Activación (Inicio): <strong>{lic.startDate}</strong></span>
                      <span>
                        Fecha Caducidad (Término):{' '}
                        <strong style={{ color: days <= 30 ? '#B83232' : '#2D6A3F' }}>{lic.endDate}</strong>
                      </span>
                      {lic.price && <span>Monto Total: <strong>{lic.price}</strong></span>}
                    </div>

                    {lic.company?.notes && (
                      <div
                        style={{
                          marginTop: '0.75rem',
                          padding: '0.6rem 0.9rem',
                          backgroundColor: '#F9F5EF',
                          borderRadius: '8px',
                          border: '1px solid #E6DCCE',
                          fontSize: '0.825rem',
                          color: '#6A5E50'
                        }}
                      >
                        <strong>Notas de la Empresa / Facturación:</strong> {lic.company.notes}
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: '180px' }}>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleOpenRenew(lic)}
                      style={{ backgroundColor: '#2D6A3F', borderColor: '#1E4A2B', gap: '0.4rem' }}
                    >
                      <RefreshCw size={15} />
                      <span>Renovar Licencia</span>
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleOpenCancel(lic)}
                      style={{ gap: '0.4rem' }}
                    >
                      <Ban size={15} />
                      <span>Cancelar Licencia</span>
                    </button>

                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleOpenMsg(lic.companyId, lic.id)}
                      style={{ gap: '0.4rem' }}
                    >
                      <Send size={15} />
                      <span>Mensaje Libre</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <QuickMessageModal
        isOpen={isQuickMsgOpen}
        onClose={() => setIsQuickMsgOpen(false)}
        initialCompanyId={selectedQuickTarget.companyId}
        initialLicenseId={selectedQuickTarget.licenseId}
      />

      <AutoEmailAlertModal
        isOpen={isAutoEmailModalOpen}
        onClose={() => setIsAutoEmailModalOpen(false)}
      />

      <RenewCancelModal
        isOpen={isRenewCancelModalOpen}
        onClose={() => setIsRenewCancelModalOpen(false)}
        license={targetRenewCancelLicense}
        mode={renewCancelMode}
      />
    </div>
  );
};
