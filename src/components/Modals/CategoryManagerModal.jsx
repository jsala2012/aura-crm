import React, { useState } from 'react';
import { X, Tag, Plus, Edit3, Trash2 } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';

export const CategoryManagerModal = ({ isOpen, onClose }) => {
  const { categories, addCategory, updateCategory, deleteCategory } = useCRM();

  const [newCatName, setNewCatName] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);
  const [editCatName, setEditCatName] = useState('');

  if (!isOpen) return null;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const ok = addCategory(newCatName);
    if (ok) {
      setNewCatName('');
    } else {
      alert('La categoría ya existe o es inválida.');
    }
  };

  const handleStartEdit = (cat) => {
    setEditingCategory(cat);
    setEditCatName(cat);
  };

  const handleSaveEdit = (cat) => {
    if (!editCatName.trim()) return;
    updateCategory(cat, editCatName);
    setEditingCategory(null);
  };

  const handleDelete = (cat) => {
    if (categories.length <= 1) {
      alert('Debes mantener al menos una categoría en el sistema.');
      return;
    }
    if (window.confirm(`¿Estás seguro de eliminar la categoría "${cat}"? Las plantillas pertenecientes a esta categoría pasarán a General.`)) {
      deleteCategory(cat);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '520px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Tag size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              Gestionar Categorías de Mensajes
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        <div className="modal-body">
          {/* Formulario para agregar nueva categoría */}
          <form onSubmit={handleAdd} style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Ej. Cotizaciones, Soporte Técnico..."
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
              <Plus size={16} /> Agregar
            </button>
          </form>

          {/* Lista de categorías editables y eliminables */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#332B23' }}>
              Categorías Registradas ({categories.length}):
            </span>
            {categories.map((cat) => (
              <div
                key={cat}
                style={{
                  backgroundColor: '#F9F5EF',
                  border: '1px solid #E6DCCE',
                  borderRadius: '10px',
                  padding: '0.6rem 0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'space-between',
                  gap: '0.75rem'
                }}
              >
                {editingCategory === cat ? (
                  <div style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
                    <input
                      type="text"
                      className="form-input"
                      style={{ padding: '0.35rem 0.6rem', fontSize: '0.875rem' }}
                      value={editCatName}
                      onChange={(e) => setEditCatName(e.target.value)}
                    />
                    <button className="btn btn-primary btn-sm" onClick={() => handleSaveEdit(cat)}>
                      Guardar
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEditingCategory(null)}>
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <>
                    <span style={{ fontWeight: 600, color: '#4A4035', fontSize: '0.9rem' }}>
                      {cat}
                    </span>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button
                        className="btn btn-secondary btn-sm btn-icon"
                        onClick={() => handleStartEdit(cat)}
                        title="Renombrar categoría"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        className="btn btn-danger btn-sm btn-icon"
                        onClick={() => handleDelete(cat)}
                        title="Eliminar categoría"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
