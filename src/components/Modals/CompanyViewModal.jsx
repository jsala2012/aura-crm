import React from 'react';
import { X, Building2, Phone, Mail, MapPin, FileText, UserCheck, ShieldCheck, Globe } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';

export const CompanyViewModal = ({ isOpen, onClose, company }) => {
  const { contacts, licenses } = useCRM();

  if (!isOpen || !company) return null;

  const companyContacts = contacts.filter((c) => c.companyId === company.id);
  const companyLicenses = licenses.filter((l) => l.companyId === company.id);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '580px', borderRadius: '18px' }}>
        {/* Header */}
        <div className="modal-header" style={{ borderBottom: '1px solid #E8D5BF', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              backgroundColor: '#F6EDDF',
              border: '1px solid #E8D5BF',
              padding: '0.5rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Building2 size={22} color="#B8864E" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#332B23', margin: 0, fontWeight: 700 }}>
                Perfil de la Empresa
              </h3>
              <span style={{ fontSize: '0.8rem', color: '#7A6E60', fontWeight: 500 }}>
                Vista de sólo lectura — {company.name}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#F6EDDF',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} color="#7A6E60" />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', paddingTop: '1.25rem' }}>
          {/* Nombre de la Empresa */}
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontWeight: 600, color: '#4A4035' }}>Nombre de la Empresa</label>
            <div style={readOnlyBoxStyle}>
              <Building2 size={16} color="#B8864E" />
              <span style={{ fontWeight: 600, color: '#332B23' }}>{company.name || 'Sin especificar'}</span>
            </div>
          </div>

          {/* RUT y Teléfono */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" style={{ fontWeight: 600, color: '#4A4035' }}>RUT Empresa</label>
              <div style={readOnlyBoxStyle}>
                <span style={{ fontWeight: 600, color: '#332B23' }}>{company.rut || 'N/A'}</span>
              </div>
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" style={{ fontWeight: 600, color: '#4A4035' }}>Teléfono Empresa</label>
              <div style={readOnlyBoxStyle}>
                <Phone size={16} color="#9E9080" />
                <span>{company.phone || 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Correo Electrónico */}
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontWeight: 600, color: '#4A4035' }}>Correo Electrónico Empresa</label>
            <div style={readOnlyBoxStyle}>
              <Mail size={16} color="#9E9080" />
              <span>{company.email || 'N/A'}</span>
            </div>
          </div>

          {/* Dirección y País */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" style={{ fontWeight: 600, color: '#4A4035' }}>Dirección</label>
              <div style={readOnlyBoxStyle}>
                <MapPin size={16} color="#9E9080" />
                <span>{company.address || 'N/A'}</span>
              </div>
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" style={{ fontWeight: 600, color: '#4A4035' }}>País de Origen / Ubicación</label>
              <div style={readOnlyBoxStyle}>
                <Globe size={16} color="#B8864E" />
                <span style={{ fontWeight: 600, color: '#B8864E' }}>{company.country || 'Sin país'}</span>
              </div>
            </div>
          </div>

          {/* Notas Importantes */}
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" style={{ fontWeight: 600, color: '#4A4035' }}>Notas Importantes & Facturación</label>
            <div style={{ ...readOnlyBoxStyle, minHeight: '60px', alignItems: 'flex-start', paddingTop: '0.6rem' }}>
              <FileText size={16} color="#9E9080" style={{ marginTop: '2px', flexShrink: 0 }} />
              <span style={{ whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                {company.notes || 'Sin notas adicionales.'}
              </span>
            </div>
          </div>

          {/* Contactos Asociados */}
          {companyContacts.length > 0 && (
            <div style={{ marginTop: '0.5rem' }}>
              <label className="form-label" style={{ fontWeight: 600, color: '#4A4035', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <UserCheck size={16} color="#B8864E" /> Contactos Asociados ({companyContacts.length})
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.4rem' }}>
                {companyContacts.map((c) => (
                  <div key={c.id} style={{
                    backgroundColor: '#FAF6F0',
                    border: '1px solid #E8D5BF',
                    borderRadius: '8px',
                    padding: '0.5rem 0.8rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem'
                  }}>
                    <div>
                      <strong>{c.name}</strong> {c.role ? `(${c.role})` : ''}
                    </div>
                    <div style={{ color: '#7A6E60' }}>
                      {c.phone} | {c.email}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Licencias Contratadas */}
          {companyLicenses.length > 0 && (
            <div style={{ marginTop: '0.25rem' }}>
              <label className="form-label" style={{ fontWeight: 600, color: '#4A4035', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={16} color="#B8864E" /> Licencias Contratadas ({companyLicenses.length})
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.4rem' }}>
                {companyLicenses.map((l) => (
                  <div key={l.id} style={{
                    backgroundColor: '#FAF6F0',
                    border: '1px solid #E8D5BF',
                    borderRadius: '8px',
                    padding: '0.5rem 0.8rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.85rem'
                  }}>
                    <div>
                      <strong>{l.productName}</strong> ({l.quantity || 1} un.)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#7A6E60' }}>
                      Vence: {l.endDate} | {l.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="modal-footer" style={{ borderTop: '1px solid #E8D5BF', paddingTop: '1rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose} style={{ padding: '0.5rem 1.5rem' }}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

const readOnlyBoxStyle = {
  backgroundColor: '#FAF6F0',
  border: '1px solid #E8D5BF',
  borderRadius: '10px',
  padding: '0.65rem 0.9rem',
  fontSize: '0.9rem',
  color: '#332B23',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  width: '100%',
  boxSizing: 'border-box'
};
