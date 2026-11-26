import React, { useState } from 'react';
import { UserCheck, Plus, Search, Edit3, Trash2, Shield, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserModal } from '../components/Modals/UserModal';
import { ForgotPasswordModal } from '../components/Modals/ForgotPasswordModal';

export const UsersView = () => {
  const { users, currentUser, deleteUser } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenNew = () => {
    setUserToEdit(null);
    setIsUserModalOpen(true);
  };

  const handleEdit = (u) => {
    setUserToEdit(u);
    setIsUserModalOpen(true);
  };

  const handleDelete = (id, name) => {
    const res = deleteUser(id);
    if (!res.success) {
      alert(res.message);
    }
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
            Administración de Usuarios & Roles
          </h1>
          <p style={{ color: '#7A6E60', fontSize: '0.95rem' }}>
            Panel de control para crear, editar, asignar roles y restablecer contraseñas de los usuarios del CRM.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={() => setIsForgotModalOpen(true)}>
            <KeyRound size={17} />
            <span>Restablecer Contraseña</span>
          </button>
          <button className="btn btn-primary" onClick={handleOpenNew}>
            <Plus size={18} />
            <span>Crear Nuevo Usuario</span>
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
            placeholder="Buscar por Nombre, Correo o Rol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Tabla de Usuarios */}
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Nombre de Usuario</th>
              <th>Correo (Login)</th>
              <th>Contraseña (Vista Admin)</th>
              <th>Rol / Permisos</th>
              <th>Fecha Registro</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: '#7A6E60' }}>
                  No se encontraron usuarios registrados.
                </td>
              </tr>
            ) : (
              filteredUsers.map((u) => {
                const isCurrent = currentUser?.id === u.id;
                const isAdmin = u.role === 'admin';

                return (
                  <tr key={u.id} style={{ backgroundColor: isCurrent ? '#FFFDF8' : 'transparent' }}>
                    <td>
                      <div style={{ fontWeight: 700, color: '#332B23', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        {u.name}
                        {isCurrent && (
                          <span style={{ fontSize: '0.7rem', backgroundColor: '#EAF4EC', color: '#2D6A3F', padding: '1px 6px', borderRadius: '4px' }}>
                            (Tú)
                          </span>
                        )}
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td>
                      <code style={{ backgroundColor: '#F9F5EF', padding: '2px 6px', borderRadius: '4px', fontSize: '0.825rem' }}>
                        {u.password}
                      </code>
                    </td>
                    <td>
                      <span
                        className={`badge ${isAdmin ? 'badge-warning' : 'badge-success'}`}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                      >
                        {isAdmin && <Shield size={12} />}
                        {isAdmin ? 'Administrador' : 'Operador'}
                      </span>
                    </td>
                    <td>{u.createdAt || 'N/A'}</td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem' }}>
                        <button
                          className="btn btn-secondary btn-sm btn-icon"
                          onClick={() => handleEdit(u)}
                          title="Editar usuario"
                        >
                          <Edit3 size={15} />
                        </button>
                        {!isCurrent && (
                          <button
                            className="btn btn-danger btn-sm btn-icon"
                            onClick={() => handleDelete(u.id, u.name)}
                            title="Eliminar usuario"
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        userToEdit={userToEdit}
      />

      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
      />
    </div>
  );
};
