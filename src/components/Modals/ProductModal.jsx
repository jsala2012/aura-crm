import React, { useState, useEffect } from 'react';
import { X, Package, DollarSign } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';
import { CURRENCIES } from '../../utils/currency';

export const ProductModal = ({ isOpen, onClose, productToEdit }) => {
  const { addProduct, updateProduct } = useCRM();

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    priceAmount: '',
    currency: 'USD'
  });

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        name: productToEdit.name || '',
        code: productToEdit.code || '',
        description: productToEdit.description || '',
        priceAmount: productToEdit.priceAmount || '',
        currency: productToEdit.currency || 'USD'
      });
    } else {
      setFormData({
        name: '',
        code: '',
        description: '',
        priceAmount: '',
        currency: 'USD'
      });
    }
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (productToEdit) {
      updateProduct(productToEdit.id, formData);
    } else {
      addProduct(formData);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Package size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              {productToEdit ? 'Editar Producto / Licencia Base' : 'Crear Producto en Catálogo'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Nombre del Producto / Licencia *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Sistema ERP Enterprise, Módulo CRM..."
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Código SKU / Referencia</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. SKU-ERP-01"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              />
            </div>

            {/* SELECTOR DE MONEDA Y MONTO DE PRECIO */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <DollarSign size={15} color="#B8864E" /> Moneda del Producto *
                </label>
                <select
                  className="form-select"
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Precio Referencial Base *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ej. 1250 / 45000 / 7500000"
                  value={formData.priceAmount}
                  onChange={(e) => setFormData({ ...formData, priceAmount: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Descripción General del Producto</label>
              <textarea
                className="form-textarea"
                placeholder="Ej. Alcance del software, módulos incluidos, número sugerido de usuarios..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {productToEdit ? 'Guardar Cambios' : 'Crear Producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
