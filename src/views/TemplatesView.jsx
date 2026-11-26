import React, { useState } from 'react';
import { MessageSquare, Plus, Edit3, Trash2, Tag, Info, Settings2 } from 'lucide-react';
import { useCRM } from '../context/CRMContext';
import { TemplateModal } from '../components/Modals/TemplateModal';
import { CategoryManagerModal } from '../components/Modals/CategoryManagerModal';

export const TemplatesView = () => {
  const { templates, categories, deleteTemplate } = useCRM();

  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [templateToEdit, setTemplateToEdit] = useState(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  const filteredTemplates = templates.filter((tpl) => {
    if (selectedCategoryFilter === 'ALL') return true;
    return tpl.category === selectedCategoryFilter;
  });

  const handleOpenNew = () => {
    setTemplateToEdit(null);
    setIsModalOpen(true);
  };

  const handleEdit = (tpl) => {
    setTemplateToEdit(tpl);
    setIsModalOpen(true);
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`¿Estás seguro de eliminar la plantilla "${title}"?`)) {
      deleteTemplate(id);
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
            Plantillas de Mensajes & Cotizaciones
          </h1>
          <p style={{ color: '#7A6E60', fontSize: '0.95rem' }}>
            Personalización de ofertas, cotizaciones multimoneda (USD, UYU, PYG) y mensajes automáticos.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={() => setIsCategoryModalOpen(true)}>
            <Settings2 size={17} />
            <span>Gestionar Categorías</span>
          </button>
          <button className="btn btn-primary" onClick={handleOpenNew}>
            <Plus size={18} />
            <span>Crear Nueva Plantilla</span>
          </button>
        </div>
      </div>

      {/* Filtro por Categorías */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '0.9rem 1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#332B23', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Tag size={16} color="#B8864E" /> Filtrar por Categoría:
          </span>
          <button
            className={`btn btn-sm ${selectedCategoryFilter === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSelectedCategoryFilter('ALL')}
          >
            Todas ({templates.length})
          </button>
          {categories.map((cat) => {
            const count = templates.filter((t) => t.category === cat).length;
            const isSel = selectedCategoryFilter === cat;
            return (
              <button
                key={cat}
                className={`btn btn-sm ${isSel ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSelectedCategoryFilter(cat)}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          backgroundColor: '#F6EDDF',
          border: '1px solid #E8D5BF',
          borderRadius: '12px',
          padding: '1rem 1.25rem',
          marginBottom: '1.75rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: '#6A5E50',
          fontSize: '0.9rem'
        }}
      >
        <Info size={20} color="#B8864E" style={{ flexShrink: 0 }} />
        <div>
          <strong>¿Cómo enviar cotizaciones?</strong> Puedes crear plantillas en la categoría <strong>Cotizaciones</strong> e incluir las etiquetas <code>{`{precio}`}</code> y <code>{`{moneda}`}</code> para enviar propuestas en Dólares ($USD), Pesos Uruguayos ($UYU) o Guaraníes (₲PYG).
        </div>
      </div>

      {/* Grid de Plantillas */}
      {filteredTemplates.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: '#7A6E60' }}>
          No hay plantillas pertenecientes a la categoría seleccionada.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {filteredTemplates.map((tpl) => (
            <div key={tpl.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.1rem', color: '#332B23', margin: 0 }}>
                    {tpl.title}
                  </h3>
                  <span
                    style={{
                      backgroundColor: '#EDE3D5',
                      color: '#4A4035',
                      fontSize: '0.725rem',
                      fontWeight: 600,
                      padding: '2px 8px',
                      borderRadius: '6px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Tag size={12} color="#B8864E" /> {tpl.category || 'General'}
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: '#F9F5EF',
                    border: '1px solid #E6DCCE',
                    borderRadius: '10px',
                    padding: '0.9rem',
                    fontSize: '0.875rem',
                    color: '#4A4035',
                    fontFamily: 'monospace',
                    lineHeight: '1.4',
                    whiteSpace: 'pre-wrap',
                    marginBottom: '1rem'
                  }}
                >
                  "{tpl.content}"
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid #E6DCCE' }}>
                <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(tpl)}>
                  <Edit3 size={15} /> Editar
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(tpl.id, tpl.title)}>
                  <Trash2 size={15} /> Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <TemplateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        templateToEdit={templateToEdit}
        openCategoryManager={() => setIsCategoryModalOpen(true)}
      />

      <CategoryManagerModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
      />
    </div>
  );
};
