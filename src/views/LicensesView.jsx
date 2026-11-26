import React, { useState } from 'react';
import { ShieldCheck, Plus, Search, Edit3, Trash2, Send, Building2, Calendar, Layers, AlertCircle, CheckCircle, RefreshCw, Ban, Globe } from 'lucide-react';
import { useCRM } from '../context/CRMContext';
import { LicenseModal } from '../components/Modals/LicenseModal';
import { QuickMessageModal } from '../components/Modals/QuickMessageModal';
import { RenewCancelModal } from '../components/Modals/RenewCancelModal';
import { CompanyViewModal } from '../components/Modals/CompanyViewModal';

export const LicensesView = () => {
  const { licenses, companies, getLicenseColorStatus, deleteLicense } = useCRM();

  const [searchTerm, setSearchTerm] = useState('');
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);
  const [licenseToEdit, setLicenseToEdit] = useState(null);

  const [isQuickMsgOpen, setIsQuickMsgOpen] = useState(false);
  const [selectedQuickTarget, setSelectedQuickTarget] = useState({});

  // Modal de Renovación / Cancelación
  const [isRenewCancelModalOpen, setIsRenewCancelModalOpen] = useState(false);
  const [targetRenewCancelLicense, setTargetRenewCancelLicense] = useState(null);
  const [renewCancelMode, setRenewCancelMode] = useState('RENEW');

  // Modal Ver Empresa (solo lectura)
  const [isCompanyViewOpen, setIsCompanyViewOpen] = useState(false);
  const [selectedCompanyView, setSelectedCompanyView] = useState(null);

  const handleViewCompany = (company) => {
    setSelectedCompanyView(company);
    setIsCompanyViewOpen(true);
  };

  const totalUnits = licenses.reduce((sum, lic) => sum + (parseInt(lic.quantity, 10) || 1), 0);

  const filteredLicenses = licenses.filter((lic) => {
    const comp = companies.find((c) => c.id === lic.companyId);
    const search = searchTerm.toLowerCase();
    return (
      lic.productName.toLowerCase().includes(search) ||
      (comp && comp.name.toLowerCase().includes(search)) ||
      (lic.startDate && lic.startDate.includes(search)) ||
      (lic.endDate && lic.endDate.includes(search)) ||
      (lic.notes && lic.notes.toLowerCase().includes(search))
    );
  });

  const handleOpenNew = () => {
    setLicenseToEdit(null);
    setIsLicenseModalOpen(true);
  };

  const handleEdit = (lic) => {
    setLicenseToEdit(lic);
    setIsLicenseModalOpen(true);
  };

  const handleDelete = (id, productName) => {
    if (window.confirm(`¿Estás seguro de eliminar la licencia "${productName}"?`)) {
      deleteLicense(id);
    }
  };

  const handleNotify = (companyId, licenseId) => {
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
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#332B23', fontWeight: 700 }}>
            Lista Editable de Productos & Licencias
          </h1>
          <p style={{ color: '#7A6E60', fontSize: '0.95rem' }}>
            Acciones rápidas de renovación/cancelación con notificación automática por correo al cliente.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <div
            style={{
              backgroundColor: '#F6EDDF',
              border: '1px solid #E8D5BF',
              borderRadius: '10px',
              padding: '0.5rem 0.9rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: '#332B23',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Layers size={17} color="#B8864E" /> Total Puestos Contratados: {totalUnits}
          </div>

          <button className="btn btn-primary" onClick={handleOpenNew}>
            <Plus size={18} />
            <span>Asignar Licencia a Cliente</span>
          </button>
        </div>
      </div>

      {/* Búsqueda */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem 1.25rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} color="#9E9080" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.75rem' }}
            placeholder="Buscar por Nombre del Producto, Empresa, Fechas o Notas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Tabla de Licencias */}
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Producto / Licencia</th>
              <th>Cliente</th>
              <th>Cantidad</th>
              <th>Activación</th>
              <th>Caducidad</th>
              <th>Estado Semáforo</th>
              <th>Monto Total</th>
              <th style={{ textAlign: 'right' }}>Acciones & Notificación</th>
            </tr>
          </thead>
          <tbody>
            {filteredLicenses.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '2rem', color: '#7A6E60' }}>
                  No hay licencias registradas que coincidan con la búsqueda.
                </td>
              </tr>
            ) : (
              filteredLicenses.map((lic) => {
                const comp = companies.find((c) => c.id === lic.companyId);
                const statusInfo = getLicenseColorStatus(lic);
                const isCancelled = lic.statusType === 'CANCELLED';

                return (
                  <tr key={lic.id} style={{ backgroundColor: isCancelled ? '#FAF5F5' : '#FFFFFF' }}>
                    <td>
                      <div style={{ fontWeight: 700, color: isCancelled ? '#8A7B6B' : '#332B23', textDecoration: isCancelled ? 'line-through' : 'none' }}>
                        {lic.productName}
                      </div>
                      {lic.notes && <div style={{ fontSize: '0.775rem', color: '#7A6E60' }}>{lic.notes}</div>}
                    </td>
                    <td>
                      {comp ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', alignItems: 'flex-start' }}>
                          <button
                            type="button"
                            onClick={() => handleViewCompany(comp)}
                            style={{
                              background: 'none',
                              border: 'none',
                              padding: 0,
                              font: 'inherit',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              color: '#332B23',
                              fontWeight: 600,
                              textAlign: 'left',
                              transition: 'color 0.15s ease'
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = '#B8864E')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = '#332B23')}
                            title="Ver perfil de la empresa (solo lectura)"
                          >
                            <Building2 size={14} color="#B8864E" />
                            <span style={{ borderBottom: '1px dotted #B8864E' }}>{comp.name}</span>
                          </button>
                          {comp.country && (
                            <span style={{
                              fontSize: '0.725rem',
                              color: '#B8864E',
                              backgroundColor: '#F6EDDF',
                              border: '1px solid #E8D5BF',
                              padding: '1px 5px',
                              borderRadius: '4px',
                              fontWeight: 600,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '3px'
                            }}>
                              <Globe size={11} color="#B8864E" /> {comp.country}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#4A4035' }}>
                          <Building2 size={14} color="#B8864E" />
                          Empresa No Encontrada
                        </span>
                      )}
                    </td>
                    <td>
                      <span
                        style={{
                          backgroundColor: '#F6EDDF',
                          color: '#B8864E',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                      >
                        <Layers size={13} /> {lic.quantity || 1} un.
                      </span>
                    </td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem' }}>
                        <Calendar size={13} color="#9E9080" /> {lic.startDate}
                      </span>
                    </td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600 }}>
                        <Calendar size={13} color="#9E9080" /> {lic.endDate}
                      </span>
                    </td>
                    <td>
                      {isCancelled ? (
                        <span className="badge badge-danger">
                          <Ban size={13} /> CANCELADA
                        </span>
                      ) : (
                        <span
                          className={`badge ${statusInfo.badgeClass}`}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                        >
                          {statusInfo.color === 'red' && <AlertCircle size={13} />}
                          {statusInfo.color === 'yellow' && <RefreshCw size={13} />}
                          {statusInfo.color === 'green' && <CheckCircle size={13} />}
                          {statusInfo.label}
                        </span>
                      )}
                    </td>
                    <td>
                      <strong>{lic.price || 'N/A'}</strong>
                    </td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.35rem' }}>
                        {/* Botón Renovar */}
                        <button
                          className="btn btn-sm"
                          onClick={() => handleOpenRenew(lic)}
                          style={{ backgroundColor: '#EAF4EC', color: '#2D6A3F', borderColor: '#C8E6C9', padding: '0.35rem 0.6rem' }}
                          title="Renovar licencia y notificar al cliente"
                        >
                          <RefreshCw size={14} /> Renovar
                        </button>

                        {/* Botón Cancelar */}
                        {!isCancelled && (
                          <button
                            className="btn btn-sm"
                            onClick={() => handleOpenCancel(lic)}
                            style={{ backgroundColor: '#FDF0F0', color: '#B83232', borderColor: '#FFCDD2', padding: '0.35rem 0.6rem' }}
                            title="Cancelar licencia y notificar al cliente"
                          >
                            <Ban size={14} /> Cancelar
                          </button>
                        )}

                        <button
                          className="btn btn-primary btn-sm btn-icon"
                          onClick={() => handleNotify(lic.companyId, lic.id)}
                          title="Enviar mensaje personalizado"
                        >
                          <Send size={14} />
                        </button>

                        <button
                          className="btn btn-secondary btn-sm btn-icon"
                          onClick={() => handleEdit(lic)}
                          title="Editar licencia"
                        >
                          <Edit3 size={14} />
                        </button>

                        <button
                          className="btn btn-danger btn-sm btn-icon"
                          onClick={() => handleDelete(lic.id, lic.productName)}
                          title="Eliminar licencia"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <LicenseModal
        isOpen={isLicenseModalOpen}
        onClose={() => setIsLicenseModalOpen(false)}
        licenseToEdit={licenseToEdit}
      />

      <QuickMessageModal
        isOpen={isQuickMsgOpen}
        onClose={() => setIsQuickMsgOpen(false)}
        initialCompanyId={selectedQuickTarget.companyId}
        initialLicenseId={selectedQuickTarget.licenseId}
      />

      <RenewCancelModal
        isOpen={isRenewCancelModalOpen}
        onClose={() => setIsRenewCancelModalOpen(false)}
        license={targetRenewCancelLicense}
        mode={renewCancelMode}
      />

      <CompanyViewModal
        isOpen={isCompanyViewOpen}
        onClose={() => setIsCompanyViewOpen(false)}
        company={selectedCompanyView}
      />
    </div>
  );
};
