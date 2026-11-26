import React, { useState } from 'react';
import { Sparkles, Lock, Mail, KeyRound, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ForgotPasswordModal } from '../components/Modals/ForgotPasswordModal';

export const LoginView = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    const result = login(email, password);
    if (!result.success) {
      setErrorMessage(result.message);
    }
  };

  return (
    <div style={loginWrapperStyle}>
      <div className="card" style={loginCardStyle}>
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={logoWrapperStyle}>
            <Sparkles size={28} color="#B8864E" />
          </div>
          <h1 style={{ fontSize: '1.6rem', color: '#332B23', fontWeight: 700, margin: '0.5rem 0 0.2rem 0' }}>
            AURA <span style={{ color: '#B8864E' }}>CRM</span>
          </h1>
          <p style={{ fontSize: '0.875rem', color: '#7A6E60' }}>
            Acceso Privado & Control de Información Real
          </p>
        </div>

        {errorMessage && (
          <div
            style={{
              backgroundColor: '#FDF0F0',
              color: '#B83232',
              border: '1px solid #FFCDD2',
              padding: '0.75rem 1rem',
              borderRadius: '10px',
              marginBottom: '1.25rem',
              fontSize: '0.875rem',
              textAlign: 'center'
            }}
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Correo Electrónico Autorizado</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} color="#9E9080" style={inputIconStyle} />
              <input
                type="email"
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="tu-correo@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Contraseña de Acceso</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color="#9E9080" style={inputIconStyle} />
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={passwordToggleStyle}
              >
                {showPassword ? <EyeOff size={18} color="#7A6E60" /> : <Eye size={18} color="#7A6E60" />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
            <button
              type="button"
              onClick={() => setIsForgotModalOpen(true)}
              style={forgotLinkStyle}
            >
              <KeyRound size={14} />
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.8rem' }}>
            Ingresar al Sistema
          </button>
        </form>
      </div>

      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
      />
    </div>
  );
};

const loginWrapperStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#FAF6F0',
  padding: '1.5rem',
  backgroundImage: 'radial-gradient(#E6DCCE 1px, transparent 1px)',
  backgroundSize: '24px 24px'
};

const loginCardStyle = {
  width: '100%',
  maxWidth: '420px',
  margin: '0 auto',
  borderRadius: '20px',
  padding: '2.25rem',
  boxShadow: '0 16px 40px rgba(90, 75, 60, 0.1)'
};

const logoWrapperStyle = {
  width: '54px',
  height: '54px',
  borderRadius: '16px',
  backgroundColor: '#F6EDDF',
  border: '1px solid #E8D5BF',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '0.25rem'
};

const inputIconStyle = {
  position: 'absolute',
  left: '0.9rem',
  top: '50%',
  transform: 'translateY(-50%)',
  pointerEvents: 'none'
};

const passwordToggleStyle = {
  position: 'absolute',
  right: '0.9rem',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'none',
  border: 'none',
  cursor: 'pointer'
};

const forgotLinkStyle = {
  background: 'none',
  border: 'none',
  color: '#B8864E',
  fontSize: '0.825rem',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.3rem',
  fontWeight: 500
};
