import React, { useState } from 'react';
import { X, KeyRound, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const ForgotPasswordModal = ({ isOpen, onClose }) => {
  const { resetPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resultMessage, setResultMessage] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !newPassword.trim()) return;

    const res = resetPassword(email, newPassword);
    setResultMessage(res);
  };

  const handleClose = () => {
    setEmail('');
    setNewPassword('');
    setResultMessage(null);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <KeyRound size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Restablecer Contraseña</h3>
          </div>
          <button onClick={handleClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {resultMessage ? (
              <div
                style={{
                  padding: '1rem',
                  borderRadius: '10px',
                  backgroundColor: resultMessage.success ? '#EAF4EC' : '#FDF0F0',
                  color: resultMessage.success ? '#2D6A3F' : '#B83232',
                  border: `1px solid ${resultMessage.success ? '#C8E6C9' : '#FFCDD2'}`,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem'
                }}
              >
                {resultMessage.success && <CheckCircle size={22} />}
                <div>{resultMessage.message}</div>
              </div>
            ) : (
              <>
                <p style={{ color: '#7A6E60', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                  Ingresa el correo electrónico asociado a tu cuenta de usuario del CRM y asigna tu nueva contraseña.
                </p>

                <div className="form-group">
                  <label className="form-label">Correo Registrado *</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Ej. tu-correo@auracrm.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Nueva Contraseña *</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Escribe tu nueva contraseña"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>
              </>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={handleClose}>
              {resultMessage ? 'Cerrar' : 'Cancelar'}
            </button>
            {!resultMessage && (
              <button type="submit" className="btn btn-primary">
                Restablecer Contraseña
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
