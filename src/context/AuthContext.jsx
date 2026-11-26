import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialUsers } from '../data/initialData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('aura_crm_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('aura_crm_current_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Cargar usuarios desde la API Centralizada
  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
        localStorage.setItem('aura_crm_users', JSON.stringify(data));
      }
    } catch (err) {
      console.log('Usando almacenamiento local de usuarios:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('aura_crm_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('aura_crm_current_user');
    }
  }, [currentUser]);

  const login = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (found) {
      setCurrentUser(found);
      return { success: true };
    }
    return { success: false, message: 'Correo o contraseña incorrectos.' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const resetPassword = async (email, newPassword) => {
    try {
      const res = await fetch('/api/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUsers((prev) =>
          prev.map((u) => (u.email.toLowerCase() === email.toLowerCase() ? { ...u, password: newPassword } : u))
        );
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Error al restablecer contraseña.' };
    } catch (err) {
      // Fallback local
      const target = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!target) {
        return { success: false, message: 'El correo especificado no se encuentra registrado.' };
      }
      setUsers((prev) =>
        prev.map((u) => (u.email.toLowerCase() === email.toLowerCase() ? { ...u, password: newPassword } : u))
      );
      return { success: true, message: 'La contraseña ha sido restablecida exitosamente.' };
    }
  };

  const addUser = async (newUser) => {
    const exists = users.some((u) => u.email.toLowerCase() === newUser.email.toLowerCase());
    if (exists) {
      return { success: false, message: 'Ya existe un usuario registrado con este correo.' };
    }

    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUsers((prev) => [data.user, ...prev]);
        return { success: true };
      }
      return { success: false, message: data.message || 'Error al crear usuario.' };
    } catch (err) {
      const created = {
        ...newUser,
        id: `u-${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setUsers((prev) => [created, ...prev]);
      return { success: true };
    }
  };

  const updateUser = async (id, updatedData) => {
    try {
      await fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
    } catch (err) {
      console.log('Error al actualizar en servidor API:', err);
    }

    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updatedData } : u)));
    if (currentUser && currentUser.id === id) {
      setCurrentUser((prev) => ({ ...prev, ...updatedData }));
    }
    return { success: true };
  };

  const deleteUser = async (id) => {
    if (currentUser && currentUser.id === id) {
      return { success: false, message: 'No puedes eliminar el usuario con el que estás conectado.' };
    }

    try {
      await fetch(`/api/users/${id}`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.log('Error al eliminar en servidor API:', err);
    }

    setUsers((prev) => prev.filter((u) => u.id !== id));
    return { success: true };
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        login,
        logout,
        resetPassword,
        addUser,
        updateUser,
        deleteUser,
        fetchUsers,
        isAdmin: currentUser?.role === 'admin'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
