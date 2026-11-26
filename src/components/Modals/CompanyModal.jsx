import React, { useState, useEffect } from 'react';
import { X, Building2 } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';

export const CompanyModal = ({ isOpen, onClose, companyToEdit }) => {
  const { addCompany, updateCompany } = useCRM();

  const [formData, setFormData] = useState({
    name: '',
    rut: '',
    email: '',
    phone: '',
    address: '',
    country: 'Chile',
    notes: ''
  });

  useEffect(() => {
    if (companyToEdit) {
      setFormData({
        name: companyToEdit.name || '',
        rut: companyToEdit.rut || '',
        email: companyToEdit.email || '',
        phone: companyToEdit.phone || '',
        address: companyToEdit.address || '',
        country: companyToEdit.country || 'Chile',
        notes: companyToEdit.notes || ''
      });
    } else {
      setFormData({
        name: '',
        rut: '',
        email: '',
        phone: '',
        address: '',
        country: 'Chile',
        notes: ''
      });
    }
  }, [companyToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (companyToEdit) {
      updateCompany(companyToEdit.id, formData);
    } else {
      addCompany(formData);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building2 size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              {companyToEdit ? 'Editar Empresa' : 'Registrar Nueva Empresa'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Nombre de la Empresa *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Constructora del Norte SpA"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">RUT Empresa *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ej. 76.890.123-K"
                  value={formData.rut}
                  onChange={(e) => setFormData({ ...formData, rut: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Teléfono Empresa</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ej. +56987654321"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Correo Electrónico Empresa</label>
              <input
                type="email"
                className="form-input"
                placeholder="Ej. contacto@empresa.cl"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Dirección (Opcional)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ej. Av. Providencia 1234, Santiago"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">País de Origen / Ubicación *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ej. Uruguay, Paraguay, México, Chile, EE.UU..."
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Notas Importantes & Facturación</label>
              <textarea
                className="form-textarea"
                placeholder="Ej. Horarios preferentes para contactar, facturación a nombre de una persona particular, observaciones..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {companyToEdit ? 'Guardar Cambios' : 'Registrar Empresa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
