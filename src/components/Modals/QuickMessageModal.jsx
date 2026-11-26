import React, { useState, useEffect } from 'react';
import { X, Send, Mail, MessageCircle, CheckCircle2, DollarSign } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';
import { useAuth } from '../../context/AuthContext';
import { CURRENCIES, formatCurrency } from '../../utils/currency';

export const QuickMessageModal = ({
  isOpen,
  onClose,
  initialCompanyId,
  initialContactId,
  initialLicenseId
}) => {
  const {
    companies,
    contacts,
    licenses,
    templates,
    getDaysRemaining,
    formatTemplateText,
    addAttention
  } = useCRM();

  const { currentUser } = useAuth();

  const [selectedCompanyId, setSelectedCompanyId] = useState('');
  const [selectedContactId, setSelectedContactId] = useState('');
  const [selectedLicenseId, setSelectedLicenseId] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');

  // Personalización Multimoneda en la Cotización/Mensaje
  const [customCurrency, setCustomCurrency] = useState('USD');
  const [customPriceAmount, setCustomPriceAmount] = useState('');

  const [messageText, setMessageText] = useState('');
  const [attentionNotes, setAttentionNotes] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSentSuccess(false);
      const firstCompanyId = initialCompanyId || (companies.length > 0 ? companies[0].id : '');
      setSelectedCompanyId(firstCompanyId);
      setSelectedContactId(initialContactId || '');
      setSelectedLicenseId(initialLicenseId || '');

      // Seleccionar preferentemente plantilla de Cotizaciones si existe
      const cotizTpl = templates.find((t) => t.category === 'Cotizaciones') || templates[0];
      setSelectedTemplateId(cotizTpl ? cotizTpl.id : '');
    }
  }, [isOpen, initialCompanyId, initialContactId, initialLicenseId, companies, templates]);

  // Empresa, contacto y licencia seleccionados
  const currentCompany = companies.find((c) => c.id === selectedCompanyId);
  const companyContacts = contacts.filter((ct) => ct.companyId === selectedCompanyId);
  const companyLicenses = licenses.filter((lic) => lic.companyId === selectedCompanyId);

  const currentContact = contacts.find((ct) => ct.id === selectedContactId) || (companyContacts.length > 0 ? companyContacts[0] : null);
  const currentLicense = licenses.find((lic) => lic.id === selectedLicenseId) || (companyLicenses.length > 0 ? companyLicenses[0] : null);

  // Inicializar precio y moneda cuando cambia la licencia seleccionada
  useEffect(() => {
    if (currentLicense) {
      setCustomCurrency(currentLicense.currency || 'USD');
      setCustomPriceAmount(currentLicense.priceAmount || '');
    }
  }, [selectedLicenseId]);

  // Actualizar el texto del mensaje cuando cambia cualquier variable de plantilla o precio
  useEffect(() => {
    if (selectedTemplateId && currentCompany) {
      const tpl = templates.find((t) => t.id === selectedTemplateId);
      if (tpl) {
        const days = currentLicense ? getDaysRemaining(currentLicense.endDate) : 30;
        const formatted = formatTemplateText(
          tpl.content,
          currentCompany,
          currentContact,
          currentLicense,
          days,
          customPriceAmount,
          customCurrency
        );
        setMessageText(formatted);
      }
    }
  }, [
    selectedTemplateId,
    selectedCompanyId,
    selectedContactId,
    selectedLicenseId,
    customPriceAmount,
    customCurrency,
    templates,
    companies,
    contacts,
    licenses
  ]);

  if (!isOpen) return null;

  const handleSendWhatsApp = () => {
    const targetPhone = currentContact?.phone || currentCompany?.phone;
    if (!targetPhone) {
      alert('Esta empresa/contacto no tiene registrado un número telefónico.');
      return;
    }

    const cleanPhone = targetPhone.replace(/[^0-9+]/g, '');
    const encodedMsg = encodeURIComponent(messageText);
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;

    window.open(waUrl, '_blank');
    recordAttention('WhatsApp');
  };

  const handleSendOutlookMail = () => {
    const targetEmail = currentContact?.email || currentCompany?.email;
    if (!targetEmail) {
      alert('Esta empresa/contacto no tiene registrado un correo electrónico.');
      return;
    }

    const tpl = templates.find((t) => t.id === selectedTemplateId);
    const isQuotation = tpl?.category === 'Cotizaciones';
    const subjectTitle = isQuotation ? 'Cotización Oficial' : 'Notificación';

    const subject = encodeURIComponent(`${subjectTitle} Aura CRM - ${currentCompany?.name || ''}`);
    const body = encodeURIComponent(messageText);
    const mailtoUrl = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
    recordAttention('Correo Outlook');
  };

  const recordAttention = (channel) => {
    const tpl = templates.find((t) => t.id === selectedTemplateId);
    const isQuotation = tpl?.category === 'Cotizaciones';

    addAttention({
      companyId: selectedCompanyId,
      contactId: currentContact?.id || '',
      licenseId: currentLicense?.id || '',
      userName: currentUser?.name || 'Usuario CRM',
      userEmail: currentUser?.email || '',
      date: new Date().toISOString(),
      channel: channel,
      notes: attentionNotes.trim() || `${isQuotation ? 'Cotización Enviada' : 'Mensaje Enviado'} vía ${channel}: "${messageText.substring(0, 100)}..."`
    });

    setSentSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1800);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '720px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Send size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              Enviar Cotización / Mensaje & Registrar Atención
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        {sentSuccess ? (
          <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <CheckCircle2 size={54} color="#2D6A3F" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: '#2D6A3F', fontSize: '1.4rem', marginBottom: '0.5rem' }}>
              ¡Atención & Cotización Registradas!
            </h3>
            <p style={{ color: '#7A6E60' }}>
              Se ha abierto el canal seleccionado y la interacción ha quedado grabada en el historial del CRM.
            </p>
          </div>
        ) : (
          <div className="modal-body">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">1. Seleccionar Empresa Cliente</label>
                <select
                  className="form-select"
                  value={selectedCompanyId}
                  onChange={(e) => setSelectedCompanyId(e.target.value)}
                >
                  {companies.map((comp) => (
                    <option key={comp.id} value={comp.id}>
                      {comp.name} ({comp.rut})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">2. Contacto Destinatario</label>
                <select
                  className="form-select"
                  value={selectedContactId}
                  onChange={(e) => setSelectedContactId(e.target.value)}
                >
                  <option value="">-- Usar datos generales de empresa --</option>
                  {companyContacts.map((ct) => (
                    <option key={ct.id} value={ct.id}>
                      {ct.name} ({ct.role || 'Contacto'})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">3. Plantilla de Mensaje / Cotización</label>
                <select
                  className="form-select"
                  value={selectedTemplateId}
                  onChange={(e) => setSelectedTemplateId(e.target.value)}
                >
                  {templates.map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      [{tpl.category}] {tpl.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Licencia / Producto a Cotizar</label>
                <select
                  className="form-select"
                  value={selectedLicenseId}
                  onChange={(e) => setSelectedLicenseId(e.target.value)}
                >
                  <option value="">-- Sin licencia específica --</option>
                  {companyLicenses.map((lic) => (
                    <option key={lic.id} value={lic.id}>
                      {lic.productName} ({lic.price})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* SELECCIÓN MULTIMONEDA PARA COTIZACIÓN */}
            <div
              style={{
                backgroundColor: '#F6EDDF',
                border: '1px solid #E8D5BF',
                borderRadius: '12px',
                padding: '0.9rem 1rem',
                marginBottom: '1.25rem'
              }}
            >
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#332B23', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}>
                <DollarSign size={16} color="#B8864E" /> Ajustar Moneda y Monto para la Cotización:
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '0.775rem' }}>Moneda</label>
                  <select
                    className="form-select"
                    style={{ backgroundColor: '#FFFFFF' }}
                    value={customCurrency}
                    onChange={(e) => setCustomCurrency(e.target.value)}
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label" style={{ fontSize: '0.775rem' }}>Monto de Cotización</label>
                  <input
                    type="text"
                    className="form-input"
                    style={{ backgroundColor: '#FFFFFF' }}
                    placeholder="Ej. 1250 / 45000 / 7500000"
                    value={customPriceAmount}
                    onChange={(e) => setCustomPriceAmount(e.target.value)}
                  />
                </div>
              </div>
              {customPriceAmount && (
                <div style={{ fontSize: '0.8rem', color: '#B8864E', marginTop: '0.4rem', fontWeight: 600 }}>
                  Resultado Formateado: {formatCurrency(customPriceAmount, customCurrency)}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Mensaje a Enviar (Personalizable)</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: '120px' }}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Observación adicional para la Bitácora de Atención</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Se envió cotización oficial en dólares con validez de 15 días."
                value={attentionNotes}
                onChange={(e) => setAttentionNotes(e.target.value)}
              />
            </div>
          </div>
        )}

        {!sentSuccess && (
          <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-outlook"
                onClick={handleSendOutlookMail}
                title="Enviar por Outlook Mail"
              >
                <Mail size={17} />
                <span>Outlook Mail</span>
              </button>
              <button
                type="button"
                className="btn btn-whatsapp"
                onClick={handleSendWhatsApp}
                title="Enviar por WhatsApp"
              >
                <MessageCircle size={17} />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
