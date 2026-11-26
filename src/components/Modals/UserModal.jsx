import React, { useState, useEffect } from 'react';
import { X, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const UserModal = ({ isOpen, onClose, userToEdit }) => {
  const { addUser, updateUser } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'operador'
  });

  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (userToEdit) {
      setFormData({
        name: userToEdit.name || '',
        email: userToEdit.email || '',
        password: userToEdit.password || '',
        role: userToEdit.role || 'operador'
      });
    } else {
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'operador'
      });
    }
    setErrorMessage('');
  }, [userToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) {
      setErrorMessage('Por favor completa todos los campos requeridos.');
      return;
    }

    if (userToEdit) {
      const res = updateUser(userToEdit.id, formData);
      if (res.success) onClose();
      else setErrorMessage(res.message);
    } else {
      const res = addUser(formData);
      if (res.success) onClose();
      else setErrorMessage(res.message);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UserCheck size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              {userToEdit ? 'Editar Usuario del CRM' : 'Crear Nuevo Usuario'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {errorMessage && (
              <div
                style={{
                  backgroundColor: '#FDF0F0',
                  color: '#B83232',
                  border: '1px solid #FFCDD2',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                  fontSize: '0.875rem'
                }}
              >
                {errorMessage}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Nombre Completo *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. María Josefa López"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Correo Electrónico (Usuario) *</label>
              <input
                type="email"
                className="form-input"
                placeholder="Ej. maria@auracrm.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Contraseña *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Contraseña"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Rol en la Plataforma *</label>
                <select
                  className="form-select"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <option value="operador">Operador (Estándar)</option>
                  <option value="admin">Administrador (Control Total)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {userToEdit ? 'Guardar Cambios' : 'Crear Usuario'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
