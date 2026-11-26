import React, { useState } from 'react';
import { History, Plus, Search, Building2, User, Calendar, Mail, MessageCircle, PhoneCall, Filter } from 'lucide-react';
import { useCRM } from '../context/CRMContext';
import { QuickMessageModal } from '../components/Modals/QuickMessageModal';

export const AttentionsView = () => {
  const { attentions, companies, contacts } = useCRM();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterChannel, setFilterChannel] = useState('ALL');
  const [isQuickMsgOpen, setIsQuickMsgOpen] = useState(false);

  const filteredAttentions = attentions.filter((att) => {
    const company = companies.find((c) => c.id === att.companyId);
    const contact = contacts.find((ct) => ct.id === att.contactId);
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (company && company.name.toLowerCase().includes(search)) ||
      (contact && contact.name.toLowerCase().includes(search)) ||
      att.userName.toLowerCase().includes(search) ||
      att.notes.toLowerCase().includes(search);

    const matchesChannel = filterChannel === 'ALL' || att.channel.includes(filterChannel);

    return matchesSearch && matchesChannel;
  });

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
            Bitácora de Registro de Atenciones
          </h1>
          <p style={{ color: '#7A6E60', fontSize: '0.95rem' }}>
            Registro transparente de interacciones: quién contactó a qué empresa, fecha exacta, canal y notas.
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => setIsQuickMsgOpen(true)}>
          <Plus size={18} />
          <span>Registrar Atención / Enviar Mensaje</span>
        </button>
      </div>

      {/* Filtros y Búsqueda */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem 1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: '1rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} color="#9E9080" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.75rem' }}
              placeholder="Buscar por Empresa, Usuario registrador o Notas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={16} color="#7A6E60" />
            <select
              className="form-select"
              value={filterChannel}
              onChange={(e) => setFilterChannel(e.target.value)}
            >
              <option value="ALL">Todos los canales</option>
              <option value="WhatsApp">Solo WhatsApp</option>
              <option value="Correo">Solo Outlook / Correo</option>
              <option value="Llamada">Llamadas / Reunión</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Atenciones */}
      {filteredAttentions.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: '#7A6E60' }}>
          No hay registros de atenciones que coincidan con la búsqueda.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredAttentions.map((att) => {
            const company = companies.find((c) => c.id === att.companyId);
            const contact = contacts.find((ct) => ct.id === att.contactId);
            const dateObj = new Date(att.date);
            const dateStr = dateObj.toLocaleDateString('es-CL', {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });
            const timeStr = dateObj.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });

            const isWa = att.channel.includes('WhatsApp');
            const isMail = att.channel.includes('Correo') || att.channel.includes('Outlook');

            return (
              <div key={att.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <Building2 size={18} color="#B8864E" />
                      <h3 style={{ fontSize: '1.15rem', color: '#332B23', margin: 0 }}>
                        {company?.name || 'Cliente'}
                      </h3>
                      {contact && (
                        <span style={{ fontSize: '0.85rem', color: '#7A6E60' }}>
                          (Contacto: <strong>{contact.name}</strong>)
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.825rem', color: '#7A6E60', marginTop: '0.2rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <User size={13} color="#B8864E" /> Atendido por: <strong>{att.userName}</strong> ({att.userEmail || 'usuario'})
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Calendar size={13} color="#9E9080" /> {dateStr} a las {timeStr} hrs
                      </span>
                    </div>
                  </div>

                  <span
                    style={{
                      padding: '0.3rem 0.8rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      backgroundColor: isWa ? '#EAF4EC' : isMail ? '#EBF3FA' : '#F9F5EF',
                      color: isWa ? '#2D6A3F' : isMail ? '#0078D4' : '#6A5E50',
                      border: `1px solid ${isWa ? '#C8E6C9' : isMail ? '#BEE0F8' : '#E6DCCE'}`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    {isWa ? <MessageCircle size={14} /> : isMail ? <Mail size={14} /> : <PhoneCall size={14} />}
                    {att.channel}
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: '#F9F5EF',
                    border: '1px solid #E6DCCE',
                    borderRadius: '10px',
                    padding: '0.85rem 1rem',
                    fontSize: '0.875rem',
                    color: '#4A4035'
                  }}
                >
                  <strong>Detalle de la Atención / Notas:</strong>
                  <p style={{ margin: '0.25rem 0 0 0', whiteSpace: 'pre-wrap' }}>
                    {att.notes}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <QuickMessageModal
        isOpen={isQuickMsgOpen}
        onClose={() => setIsQuickMsgOpen(false)}
      />
    </div>
  );
};
