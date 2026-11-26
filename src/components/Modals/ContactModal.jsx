import React, { useState, useEffect } from 'react';
import { X, UserPlus } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';

export const ContactModal = ({ isOpen, onClose, contactToEdit, initialCompanyId }) => {
  const { companies, addContact, updateContact } = useCRM();

  const [formData, setFormData] = useState({
    companyId: initialCompanyId || '',
    name: '',
    email: '',
    phone: '',
    role: ''
  });

  useEffect(() => {
    if (contactToEdit) {
      setFormData({
        companyId: contactToEdit.companyId || '',
        name: contactToEdit.name || '',
        email: contactToEdit.email || '',
        phone: contactToEdit.phone || '',
        role: contactToEdit.role || ''
      });
    } else {
      setFormData({
        companyId: initialCompanyId || (companies.length > 0 ? companies[0].id : ''),
        name: '',
        email: '',
        phone: '',
        role: ''
      });
    }
  }, [contactToEdit, initialCompanyId, isOpen, companies]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.companyId) return;

    if (contactToEdit) {
      updateContact(contactToEdit.id, formData);
    } else {
      addContact(formData);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UserPlus size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              {contactToEdit ? 'Editar Contacto' : 'Asignar Nuevo Contacto'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Empresa Perteneciente *</label>
              <select
                className="form-select"
                value={formData.companyId}
                onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
                required
              >
                <option value="">-- Seleccionar Empresa --</option>
                {companies.map((comp) => (
                  <option key={comp.id} value={comp.id}>
                    {comp.name} ({comp.rut})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Nombre del Contacto *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Juan Pérez"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Correo Electrónico *</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="Ej. juan.perez@empresa.cl"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Teléfono / WhatsApp *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ej. +56987654321"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Cargo / Función</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Gerente de Adquisiciones, Comprador, Encargado TI"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {contactToEdit ? 'Guardar Cambios' : 'Asignar Contacto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
