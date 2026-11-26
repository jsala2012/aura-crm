import React, { useState } from 'react';
import { Users, Plus, Search, Edit3, Trash2, Mail, MessageCircle, Building2 } from 'lucide-react';
import { useCRM } from '../context/CRMContext';
import { ContactModal } from '../components/Modals/ContactModal';
import { QuickMessageModal } from '../components/Modals/QuickMessageModal';
import { CompanyViewModal } from '../components/Modals/CompanyViewModal';

export const ContactsView = () => {
  const { contacts, companies, deleteContact } = useCRM();

  const [searchTerm, setSearchTerm] = useState('');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactToEdit, setContactToEdit] = useState(null);

  const [isQuickMsgOpen, setIsQuickMsgOpen] = useState(false);
  const [selectedQuickTarget, setSelectedQuickTarget] = useState({});

  const [isCompanyViewOpen, setIsCompanyViewOpen] = useState(false);
  const [selectedCompanyView, setSelectedCompanyView] = useState(null);

  const handleViewCompany = (company) => {
    setSelectedCompanyView(company);
    setIsCompanyViewOpen(true);
  };

  const filteredContacts = contacts.filter((ct) => {
    const company = companies.find((c) => c.id === ct.companyId);
    const search = searchTerm.toLowerCase();
    return (
      ct.name.toLowerCase().includes(search) ||
      ct.email.toLowerCase().includes(search) ||
      ct.phone.toLowerCase().includes(search) ||
      (company && company.name.toLowerCase().includes(search))
    );
  });

  const handleOpenNew = () => {
    setContactToEdit(null);
    setIsContactModalOpen(true);
  };

  const handleEdit = (ct) => {
    setContactToEdit(ct);
    setIsContactModalOpen(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Estás seguro de eliminar el contacto "${name}"?`)) {
      deleteContact(id);
    }
  };

  const handleSendMessage = (companyId, contactId) => {
    setSelectedQuickTarget({ companyId, contactId });
    setIsQuickMsgOpen(true);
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
            Contactos de Clientes
          </h1>
          <p style={{ color: '#7A6E60', fontSize: '0.95rem' }}>
            Listado de ejecutivos y encargados de compra por empresa con acciones rápidas a WhatsApp y Outlook.
          </p>
        </div>

        <button className="btn btn-primary" onClick={handleOpenNew}>
          <Plus size={18} />
          <span>Asignar Nuevo Contacto</span>
        </button>
      </div>

      {/* Búsqueda */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem 1.25rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} color="#9E9080" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.75rem' }}
            placeholder="Buscar por Nombre del Contacto, Correo, Teléfono o Empresa..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Tabla de Contactos */}
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Contacto</th>
              <th>Empresa Vinculada</th>
              <th>Cargo / Rol</th>
              <th>Correo</th>
              <th>Teléfono / WhatsApp</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredContacts.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: '#7A6E60' }}>
                  No hay contactos registrados que coincidan con la búsqueda.
                </td>
              </tr>
            ) : (
              filteredContacts.map((ct) => {
                const company = companies.find((c) => c.id === ct.companyId);
                return (
                  <tr key={ct.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: '#332B23' }}>{ct.name}</div>
                    </td>
                    <td>
                      {company ? (
                        <button
                          type="button"
                          onClick={() => handleViewCompany(company)}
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
                            textAlign: 'left'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = '#B8864E')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = '#332B23')}
                          title="Ver perfil de la empresa (solo lectura)"
                        >
                          <Building2 size={15} color="#B8864E" />
                          <span style={{ borderBottom: '1px dotted #B8864E' }}>{company.name}</span>
                        </button>
                      ) : (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#4A4035' }}>
                          <Building2 size={15} color="#B8864E" />
                          Empresa No Encontrada
                        </span>
                      )}
                    </td>
                    <td>{ct.role || 'Sin cargo especificado'}</td>
                    <td>
                      <a href={`mailto:${ct.email}`} style={{ color: '#0078D4', textDecoration: 'none' }}>
                        {ct.email}
                      </a>
                    </td>
                    <td>{ct.phone}</td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem' }}>
                        <button
                          className="btn btn-whatsapp btn-sm btn-icon"
                          onClick={() => handleSendMessage(ct.companyId, ct.id)}
                          title="Enviar WhatsApp"
                        >
                          <MessageCircle size={15} />
                        </button>
                        <button
                          className="btn btn-outlook btn-sm btn-icon"
                          onClick={() => handleSendMessage(ct.companyId, ct.id)}
                          title="Enviar correo Outlook"
                        >
                          <Mail size={15} />
                        </button>
                        <button
                          className="btn btn-secondary btn-sm btn-icon"
                          onClick={() => handleEdit(ct)}
                          title="Editar contacto"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          className="btn btn-danger btn-sm btn-icon"
                          onClick={() => handleDelete(ct.id, ct.name)}
                          title="Eliminar contacto"
                        >
                          <Trash2 size={15} />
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

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        contactToEdit={contactToEdit}
      />

      <QuickMessageModal
        isOpen={isQuickMsgOpen}
        onClose={() => setIsQuickMsgOpen(false)}
        initialCompanyId={selectedQuickTarget.companyId}
        initialContactId={selectedQuickTarget.contactId}
      />

      <CompanyViewModal
        isOpen={isCompanyViewOpen}
        onClose={() => setIsCompanyViewOpen(false)}
        company={selectedCompanyView}
      />
    </div>
  );
};
