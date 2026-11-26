import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, DollarSign, Layers } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';
import { CURRENCIES } from '../../utils/currency';

export const LicenseModal = ({ isOpen, onClose, licenseToEdit }) => {
  const { products, companies, addLicense, updateLicense } = useCRM();

  const [formData, setFormData] = useState({
    companyId: '',
    productId: '',
    productName: '',
    quantity: 1,
    startDate: '',
    endDate: '',
    priceAmount: '',
    currency: 'USD',
    statusType: 'AUTO',
    notes: ''
  });

  useEffect(() => {
    if (licenseToEdit) {
      setFormData({
        companyId: licenseToEdit.companyId || '',
        productId: licenseToEdit.productId || '',
        productName: licenseToEdit.productName || '',
        quantity: licenseToEdit.quantity || 1,
        startDate: licenseToEdit.startDate || '',
        endDate: licenseToEdit.endDate || '',
        priceAmount: licenseToEdit.priceAmount || '',
        currency: licenseToEdit.currency || 'USD',
        statusType: licenseToEdit.statusType || 'AUTO',
        notes: licenseToEdit.notes || ''
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      const nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      const nextYearStr = nextYear.toISOString().split('T')[0];

      const defaultProd = products.length > 0 ? products[0] : null;

      setFormData({
        companyId: companies.length > 0 ? companies[0].id : '',
        productId: defaultProd ? defaultProd.id : '',
        productName: defaultProd ? defaultProd.name : '',
        quantity: 1,
        startDate: today,
        endDate: nextYearStr,
        priceAmount: defaultProd ? defaultProd.priceAmount || '' : '',
        currency: defaultProd ? defaultProd.currency || 'USD' : 'USD',
        statusType: 'AUTO',
        notes: ''
      });
    }
  }, [licenseToEdit, isOpen, companies, products]);

  if (!isOpen) return null;

  const handleSelectProduct = (e) => {
    const pId = e.target.value;
    if (pId === 'custom') {
      setFormData({ ...formData, productId: '', productName: '' });
    } else {
      const prod = products.find((p) => p.id === pId);
      if (prod) {
        setFormData({
          ...formData,
          productId: prod.id,
          productName: prod.name,
          priceAmount: prod.priceAmount || formData.priceAmount,
          currency: prod.currency || formData.currency
        });
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.productName.trim() || !formData.companyId || !formData.endDate) return;

    if (licenseToEdit) {
      updateLicense(licenseToEdit.id, formData);
    } else {
      addLicense(formData);
    }
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              {licenseToEdit ? 'Editar Licencia Asignada' : 'Asignar Licencia Vendida a Cliente'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">1. Seleccionar Empresa Cliente *</label>
              <select
                className="form-select"
                value={formData.companyId}
                onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
                required
              >
                <option value="">-- Seleccionar Empresa --</option>
                {companies.map((comp) => (
                  <option key={comp.id} value={comp.id}>
                    {comp.name} ({comp.rut})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">2. Producto / Licencia del Catálogo *</label>
                <select
                  className="form-select"
                  value={formData.productId || 'custom'}
                  onChange={handleSelectProduct}
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.basePrice || 'Sin precio base'})
                    </option>
                  ))}
                  <option value="custom">-- Otro / Personalizado --</option>
                </select>
              </div>

              {/* CANTIDAD DE LICENCIAS CONTRATADAS */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Layers size={15} color="#B8864E" /> Cantidad / Puestos *
                </label>
                <input
                  type="number"
                  min="1"
                  className="form-input"
                  placeholder="Ej. 1, 3, 5"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value, 10) || 1 })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Nombre del Producto / Licencia *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Nombre del producto o software"
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Fecha de Activación (Inicio) *</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Fecha de Caducidad (Término) *</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* MONEDA Y MONTO */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <DollarSign size={15} color="#B8864E" /> Moneda de la Venta *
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
                <label className="form-label">Monto Total Pactado *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ej. 1950 / 45000 / 7500000"
                  value={formData.priceAmount}
                  onChange={(e) => setFormData({ ...formData, priceAmount: e.target.value })}
                />
              </div>
            </div>

            {/* ESTADO SEMÁFORO Y RENOVACIÓN */}
            <div className="form-group">
              <label className="form-label">Estado de Renovación / Modificación</label>
              <select
                className="form-select"
                value={formData.statusType}
                onChange={(e) => setFormData({ ...formData, statusType: e.target.value })}
              >
                <option value="AUTO">⚙️ Automático según fecha de vencimiento</option>
                <option value="RENOVATION">🟡 En Período de Renovación / Negociación de Cambios</option>
                <option value="ACTIVE">🟢 Vigente & Confirmado</option>
                <option value="EXPIRED">🔴 Vencido / En Riesgo</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Notas o Claves de Activación</label>
              <textarea
                className="form-textarea"
                placeholder="Ej. 3 puestos contratados para equipo de terreno, negociación en curso..."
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
              {licenseToEdit ? 'Guardar Cambios' : 'Asignar Licencia'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
