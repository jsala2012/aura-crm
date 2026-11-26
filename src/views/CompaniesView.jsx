import React, { useState } from 'react';
import { Building2, Plus, Search, Edit3, Trash2, UserPlus, Phone, Mail, FileText, ChevronDown, ChevronUp, Globe } from 'lucide-react';
import { useCRM } from '../context/CRMContext';
import { CompanyModal } from '../components/Modals/CompanyModal';
import { ContactModal } from '../components/Modals/ContactModal';

export const CompaniesView = () => {
  const { companies, contacts, licenses, deleteCompany } = useCRM();

  const [searchTerm, setSearchTerm] = useState('');
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [companyToEdit, setCompanyToEdit] = useState(null);

  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [assignCompanyId, setAssignCompanyId] = useState('');

  const [expandedCompanyId, setExpandedCompanyId] = useState(null);

  const filteredCompanies = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.rut.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.email && c.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleOpenNew = () => {
    setCompanyToEdit(null);
    setIsCompanyModalOpen(true);
  };

  const handleEdit = (company) => {
    setCompanyToEdit(company);
    setIsCompanyModalOpen(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Estás seguro de eliminar la empresa "${name}"? También se eliminarán sus contactos y licencias asociadas.`)) {
      deleteCompany(id);
    }
  };

  const handleAddContact = (companyId) => {
    setAssignCompanyId(companyId);
    setIsContactModalOpen(true);
  };

  const toggleExpand = (id) => {
    setExpandedCompanyId(expandedCompanyId === id ? null : id);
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
            Gestión de Empresas (Clientes)
          </h1>
          <p style={{ color: '#7A6E60', fontSize: '0.95rem' }}>
            Registro de clientes corporativos, RUT, teléfonos, correos y notas especiales de facturación.
          </p>
        </div>

        <button className="btn btn-primary" onClick={handleOpenNew}>
          <Plus size={18} />
          <span>Registrar Empresa</span>
        </button>
      </div>

      {/* Barra de Búsqueda */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem 1.25rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} color="#9E9080" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.75rem' }}
            placeholder="Buscar por Nombre de Empresa, RUT o Correo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Lista de Empresas */}
      {filteredCompanies.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: '#7A6E60' }}>
          No se encontraron empresas registradas.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredCompanies.map((comp) => {
            const compContacts = contacts.filter((ct) => ct.companyId === comp.id);
            const compLicenses = licenses.filter((lic) => lic.companyId === comp.id);
            const isExpanded = expandedCompanyId === comp.id;

            return (
              <div key={comp.id} className="card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between',
                    gap: '1rem',
                    flexWrap: 'wrap'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        backgroundColor: '#F6EDDF',
                        border: '1px solid #E8D5BF',
                        display: 'flex',
                        alignItems: 'center',
                        justify: 'center',
                        flexShrink: 0
                      }}
                    >
                      <Building2 size={22} color="#B8864E" />
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <h3 style={{ fontSize: '1.2rem', color: '#332B23', margin: 0 }}>
                          {comp.name}
                        </h3>
                        <span style={rutTagStyle}>RUT: {comp.rut}</span>
                        {comp.country && (
                          <span style={countryTagStyle}>
                            <Globe size={12} color="#B8864E" /> {comp.country}
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: '1.25rem', marginTop: '0.3rem', fontSize: '0.875rem', color: '#7A6E60', flexWrap: 'wrap' }}>
                        {comp.phone && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Phone size={14} color="#8A7B6B" /> {comp.phone}
                          </span>
                        )}
                        {comp.email && (
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Mail size={14} color="#8A7B6B" /> {comp.email}
                          </span>
                        )}
                        <span style={{ fontWeight: 600, color: '#B8864E' }}>
                          {compContacts.length} contacto(s) | {compLicenses.length} licencia(s)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleAddContact(comp.id)}
                      title="Asignar nuevo contacto"
                    >
                      <UserPlus size={15} />
                      <span>+ Contacto</span>
                    </button>

                    <button
                      className="btn btn-secondary btn-sm btn-icon"
                      onClick={() => handleEdit(comp)}
                      title="Editar empresa"
                    >
                      <Edit3 size={16} />
                    </button>

                    <button
                      className="btn btn-danger btn-sm btn-icon"
                      onClick={() => handleDelete(comp.id, comp.name)}
                      title="Eliminar empresa"
                    >
                      <Trash2 size={16} />
                    </button>

                    <button
                      className="btn btn-secondary btn-sm btn-icon"
                      onClick={() => toggleExpand(comp.id)}
                      title="Ver detalles"
                    >
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>

                {/* Notas de Facturación y Contactos Expandibles */}
                {isExpanded && (
                  <div
                    style={{
                      marginTop: '1.25rem',
                      paddingTop: '1.25rem',
                      borderTop: '1px solid #E6DCCE',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '1.25rem'
                    }}
                  >
                    {/* Sección Notas */}
                    <div style={{ backgroundColor: '#F9F5EF', padding: '1rem', borderRadius: '12px', border: '1px solid #E6DCCE' }}>
                      <h4 style={{ fontSize: '0.9rem', color: '#332B23', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                        <FileText size={16} color="#B8864E" /> Notas Importantes & Facturación
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#6A5E50', whiteSpace: 'pre-wrap', margin: 0 }}>
                        {comp.notes || 'Sin notas ni observaciones adicionales registradas.'}
                      </p>
                    </div>

                    {/* Contactos de la empresa */}
                    <div style={{ backgroundColor: '#F9F5EF', padding: '1rem', borderRadius: '12px', border: '1px solid #E6DCCE' }}>
                      <h4 style={{ fontSize: '0.9rem', color: '#332B23', marginBottom: '0.5rem' }}>
                        Contactos Asignados ({compContacts.length})
                      </h4>
                      {compContacts.length === 0 ? (
                        <p style={{ fontSize: '0.85rem', color: '#9E9080', margin: 0 }}>
                          No hay contactos vinculados a esta empresa aún.
                        </p>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {compContacts.map((ct) => (
                            <div
                              key={ct.id}
                              style={{
                                backgroundColor: '#FFFFFF',
                                padding: '0.5rem 0.75rem',
                                borderRadius: '8px',
                                border: '1px solid #E6DCCE',
                                fontSize: '0.825rem',
                                display: 'flex',
                                justifyContent: 'space-between'
                              }}
                            >
                              <div>
                                <strong>{ct.name}</strong> ({ct.role || 'Contacto'})
                                <div style={{ color: '#7A6E60' }}>
                                  {ct.email} | {ct.phone}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <CompanyModal
        isOpen={isCompanyModalOpen}
        onClose={() => setIsCompanyModalOpen(false)}
        companyToEdit={companyToEdit}
      />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        initialCompanyId={assignCompanyId}
      />
    </div>
  );
};

const rutTagStyle = {
  backgroundColor: '#EDE3D5',
  color: '#4A4035',
  fontSize: '0.775rem',
  fontWeight: 700,
  padding: '2px 8px',
  borderRadius: '6px'
};

const countryTagStyle = {
  backgroundColor: '#F6EDDF',
  color: '#B8864E',
  border: '1px solid #E8D5BF',
  fontSize: '0.775rem',
  fontWeight: 700,
  padding: '2px 8px',
  borderRadius: '6px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.3rem'
};
