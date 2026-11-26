import React, { useState, useEffect } from 'react';
import { X, MessageSquare, Info, Plus } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';

export const TemplateModal = ({ isOpen, onClose, templateToEdit, openCategoryManager }) => {
  const { categories, addTemplate, updateTemplate } = useCRM();

  const [formData, setFormData] = useState({
    title: '',
    category: categories.length > 0 ? categories[0] : 'Cotizaciones',
    content: ''
  });

  useEffect(() => {
    if (templateToEdit) {
      setFormData({
        title: templateToEdit.title || '',
        category: templateToEdit.category || (categories.length > 0 ? categories[0] : 'Cotizaciones'),
        content: templateToEdit.content || ''
      });
    } else {
      setFormData({
        title: '',
        category: categories.includes('Cotizaciones') ? 'Cotizaciones' : categories[0] || 'General / Atenciones',
        content: ''
      });
    }
  }, [templateToEdit, isOpen, categories]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    if (templateToEdit) {
      updateTemplate(templateToEdit.id, formData);
    } else {
      addTemplate(formData);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MessageSquare size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              {templateToEdit ? 'Editar Plantilla de Mensaje / Cotización' : 'Crear Plantilla de Mensaje / Cotización'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Título de la Plantilla *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Cotización Oficial de Licencia ERP"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <label className="form-label" style={{ margin: 0 }}>Categoría *</label>
                <button
                  type="button"
                  onClick={openCategoryManager}
                  style={{ background: 'none', border: 'none', color: '#B8864E', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}
                >
                  <Plus size={14} /> Gestionar Categorías
                </button>
              </div>

              <select
                className="form-select"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Contenido del Mensaje / Cotización *</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: '130px' }}
                placeholder="Escribe aquí tu propuesta o mensaje. Puedes usar variables dinámicas entre llaves {empresa}, {precio}, {moneda}, etc."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                required
              />
            </div>

            <div
              style={{
                backgroundColor: '#F6EDDF',
                border: '1px solid #E8D5BF',
                borderRadius: '10px',
                padding: '0.75rem 1rem',
                fontSize: '0.8rem',
                color: '#6A5E50'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600, color: '#332B23', marginBottom: '0.25rem' }}>
                <Info size={15} color="#B8864E" /> Variables Dinámicas Disponibles:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                <code style={codeTagStyle}>{`{empresa}`}</code>
                <code style={codeTagStyle}>{`{rut}`}</code>
                <code style={codeTagStyle}>{`{nombre_contacto}`}</code>
                <code style={codeTagStyle}>{`{producto}`}</code>
                <code style={codeTagStyle}>{`{precio}`}</code>
                <code style={codeTagStyle}>{`{moneda}`}</code>
                <code style={codeTagStyle}>{`{fecha_termino}`}</code>
                <code style={codeTagStyle}>{`{dias_restantes}`}</code>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {templateToEdit ? 'Guardar Cambios' : 'Crear Plantilla'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const codeTagStyle = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E6DCCE',
  padding: '1px 6px',
  borderRadius: '4px',
  fontFamily: 'monospace',
  fontSize: '0.775rem',
  color: '#B8864E'
};
