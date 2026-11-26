import React, { useState } from 'react';
import { Package, Plus, Search, Edit3, Trash2, Tag, ShieldCheck } from 'lucide-react';
import { useCRM } from '../context/CRMContext';
import { ProductModal } from '../components/Modals/ProductModal';

export const ProductsView = ({ openAssignModal }) => {
  const { products, deleteProduct } = useCRM();

  const [searchTerm, setSearchTerm] = useState('');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.code && p.code.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p.currency && p.currency.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleOpenNew = () => {
    setProductToEdit(null);
    setIsProductModalOpen(true);
  };

  const handleEdit = (prod) => {
    setProductToEdit(prod);
    setIsProductModalOpen(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Estás seguro de eliminar el producto "${name}" del catálogo?`)) {
      deleteProduct(id);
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
            Catálogo de Productos Multimoneda
          </h1>
          <p style={{ color: '#7A6E60', fontSize: '0.95rem' }}>
            Registro maestro en Dólares ($USD), Pesos Uruguayos ($UYU) y Guaraníes (₲PYG).
          </p>
        </div>

        <button className="btn btn-primary" onClick={handleOpenNew}>
          <Plus size={18} />
          <span>Crear Producto en Catálogo</span>
        </button>
      </div>

      {/* Búsqueda */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem 1.25rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} color="#9E9080" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.75rem' }}
            placeholder="Buscar por Nombre, Código SKU, Moneda (USD, UYU, PYG)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Grid de Productos Base */}
      {filteredProducts.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: '#7A6E60' }}>
          No hay productos en el catálogo que coincidan con la búsqueda.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filteredProducts.map((prod) => (
            <div key={prod.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        backgroundColor: '#F6EDDF',
                        border: '1px solid #E8D5BF',
                        display: 'flex',
                        alignItems: 'center',
                        justify: 'center'
                      }}
                    >
                      <Package size={20} color="#B8864E" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', color: '#332B23', margin: 0 }}>
                        {prod.name}
                      </h3>
                      {prod.code && (
                        <span style={{ fontSize: '0.75rem', color: '#7A6E60', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Tag size={12} color="#B8864E" /> {prod.code}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>
                    {prod.basePrice || 'Catálogo'}
                  </span>
                </div>

                <p style={{ fontSize: '0.875rem', color: '#6A5E50', margin: '0.5rem 0 1rem 0' }}>
                  {prod.description || 'Sin descripción detallada.'}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid #E6DCCE' }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={openAssignModal}
                  style={{ gap: '0.35rem', fontSize: '0.8rem' }}
                >
                  <ShieldCheck size={14} color="#B8864E" /> Asignar a Cliente
                </button>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button
                    className="btn btn-secondary btn-sm btn-icon"
                    onClick={() => handleEdit(prod)}
                    title="Editar producto"
                  >
                    <Edit3 size={15} />
                  </button>

                  <button
                    className="btn btn-danger btn-sm btn-icon"
                    onClick={() => handleDelete(prod.id, prod.name)}
                    title="Eliminar producto"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        productToEdit={productToEdit}
      />
    </div>
  );
};
