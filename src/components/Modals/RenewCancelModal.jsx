import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Ban, Mail, MessageCircle, CheckCircle2, Calendar } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';
import { useAuth } from '../../context/AuthContext';

export const RenewCancelModal = ({ isOpen, onClose, license, mode }) => {
  // mode: 'RENEW' o 'CANCEL'
  const { companies, contacts, updateLicense, addAttention } = useCRM();
  const { currentUser } = useAuth();

  const [newEndDate, setNewEndDate] = useState('');
  const [reasonNotes, setReasonNotes] = useState('');
  const [actionDone, setActionDone] = useState(false);
  const [executedData, setExecutedData] = useState(null);

  useEffect(() => {
    if (isOpen && license) {
      setActionDone(false);
      setExecutedData(null);
      setReasonNotes('');

      // Si es renovación, calcular +1 año desde hoy o desde la fecha término actual
      const currentEnd = new Date(license.endDate || new Date());
      const baseDate = currentEnd > new Date() ? currentEnd : new Date();
      baseDate.setFullYear(baseDate.getFullYear() + 1);
      setNewEndDate(baseDate.toISOString().split('T')[0]);
    }
  }, [isOpen, license, mode]);

  if (!isOpen || !license) return null;

  const company = companies.find((c) => c.id === license.companyId);
  const companyContacts = contacts.filter((ct) => ct.companyId === license.companyId);
  const targetContact = companyContacts.length > 0 ? companyContacts[0] : null;

  const handleConfirmRenew = () => {
    if (!newEndDate) return;

    // 1. Actualizar licencia
    updateLicense(license.id, {
      ...license,
      endDate: newEndDate,
      statusType: 'ACTIVE'
    });

    const contactName = targetContact?.name || company?.name || 'Cliente';
    const targetEmail = targetContact?.email || company?.email || '';
    const targetPhone = targetContact?.phone || company?.phone || '';

    // 2. Construir mensaje de correo de renovación
    const subject = `Confirmación de Renovación de Licencia - ${license.productName}`;
    const message = `Estimado/a ${contactName} de ${company?.name || 'su empresa'}:\n\n` +
      `Nos complace informarle que la licencia '${license.productName}' (${license.quantity || 1} unidades/puestos) ` +
      `ha sido RENOVADA exitosamente en Aura CRM hasta el ${newEndDate}.\n\n` +
      `Monto pactado: ${license.price || 'N/A'}.\n` +
      `Agradecemos su preferencia. Quedamos a su disposición para cualquier consulta.`;

    // 3. Registrar atención en bitácora
    addAttention({
      companyId: license.companyId,
      contactId: targetContact?.id || '',
      licenseId: license.id,
      userName: currentUser?.name || 'Usuario CRM',
      userEmail: currentUser?.email || '',
      date: new Date().toISOString(),
      channel: 'Renovación de Licencia (Procesada)',
      notes: `Licencia '${license.productName}' renovada hasta el ${newEndDate}. ${reasonNotes ? 'Observación: ' + reasonNotes : ''}`
    });

    setExecutedData({
      subject,
      message,
      email: targetEmail,
      phone: targetPhone,
      mode: 'RENEW'
    });
    setActionDone(true);
  };

  const handleConfirmCancel = () => {
    // 1. Actualizar licencia a cancelada
    updateLicense(license.id, {
      ...license,
      statusType: 'CANCELLED'
    });

    const contactName = targetContact?.name || company?.name || 'Cliente';
    const targetEmail = targetContact?.email || company?.email || '';
    const targetPhone = targetContact?.phone || company?.phone || '';

    // 2. Construir mensaje de correo de cancelación
    const subject = `Notificación de Cancelación de Licencia - ${license.productName}`;
    const message = `Estimado/a ${contactName} de ${company?.name || 'su empresa'}:\n\n` +
      `Le confirmamos que la licencia '${license.productName}' ha sido CANCELADA en nuestra plataforma con fecha ${new Date().toLocaleDateString('es-CL')}.\n\n` +
      `${reasonNotes ? 'Motivo/Observación: ' + reasonNotes + '\n\n' : ''}` +
      `Si en el futuro desea reactivar sus servicios o consultar por nuevos planes, estaremos encantados de atenderle.`;

    // 3. Registrar atención en bitácora
    addAttention({
      companyId: license.companyId,
      contactId: targetContact?.id || '',
      licenseId: license.id,
      userName: currentUser?.name || 'Usuario CRM',
      userEmail: currentUser?.email || '',
      date: new Date().toISOString(),
      channel: 'Cancelación de Licencia (Procesada)',
      notes: `Licencia '${license.productName}' cancelada. Motivo: ${reasonNotes || 'Solicitud de cliente / Término de servicio'}`
    });

    setExecutedData({
      subject,
      message,
      email: targetEmail,
      phone: targetPhone,
      mode: 'CANCEL'
    });
    setActionDone(true);
  };

  const handleOpenOutlook = () => {
    if (!executedData?.email) {
      alert('Esta empresa/contacto no tiene registrado un correo electrónico.');
      return;
    }
    const mailtoUrl = `mailto:${executedData.email}?subject=${encodeURIComponent(executedData.subject)}&body=${encodeURIComponent(executedData.message)}`;
    window.location.href = mailtoUrl;
    onClose();
  };

  const handleOpenWhatsApp = () => {
    if (!executedData?.phone) {
      alert('Esta empresa/contacto no tiene registrado un número telefónico.');
      return;
    }
    const cleanPhone = executedData.phone.replace(/[^0-9+]/g, '');
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(executedData.message)}`;
    window.open(waUrl, '_blank');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '620px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {mode === 'RENEW' ? (
              <RefreshCw size={20} color="#2D6A3F" />
            ) : (
              <Ban size={20} color="#B83232" />
            )}
            <h3 style={{ fontSize: '1.1rem', margin: 0, color: mode === 'RENEW' ? '#2D6A3F' : '#B83232' }}>
              {mode === 'RENEW' ? 'Renovar Licencia de Cliente' : 'Cancelar Licencia de Cliente'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        {actionDone ? (
          <div style={{ padding: '2.5rem 1.5rem', textAlign: 'center' }}>
            <CheckCircle2 size={54} color={mode === 'RENEW' ? '#2D6A3F' : '#B83232'} style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: mode === 'RENEW' ? '#2D6A3F' : '#B83232', fontSize: '1.3rem', marginBottom: '0.5rem' }}>
              {mode === 'RENEW' ? '¡Licencia Renovada & Registrada!' : '¡Licencia Cancelada & Registrada!'}
            </h3>
            <p style={{ color: '#7A6E60', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Se ha actualizado el estado de la licencia y grabado el registro en la Bitácora de Atenciones. Ahora puedes notificar al cliente:
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
              <button className="btn btn-outlook" onClick={handleOpenOutlook}>
                <Mail size={16} /> Enviar Correo en Outlook
              </button>
              <button className="btn btn-whatsapp" onClick={handleOpenWhatsApp}>
                <MessageCircle size={16} /> Enviar WhatsApp
              </button>
            </div>
          </div>
        ) : (
          <div className="modal-body">
            <div style={{ backgroundColor: '#F9F5EF', padding: '1rem', borderRadius: '12px', border: '1px solid #E6DCCE', marginBottom: '1.25rem' }}>
              <div style={{ fontWeight: 700, color: '#332B23', fontSize: '1rem' }}>
                {license.productName} ({license.quantity || 1} unidades)
              </div>
              <div style={{ color: '#7A6E60', fontSize: '0.875rem', marginTop: '2px' }}>
                Empresa: <strong>{company?.name}</strong> | RUT: {company?.rut}
              </div>
            </div>

            {mode === 'RENEW' ? (
              <>
                <div className="form-group">
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Calendar size={16} color="#2D6A3F" /> Nueva Fecha de Caducidad (Término) *
                  </label>
                  <input
                    type="date"
                    className="form-input"
                    value={newEndDate}
                    onChange={(e) => setNewEndDate(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Notas u Observaciones de la Renovación</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Ej. Renovación acordada por 12 meses adicionales con transferencia bancaria..."
                    value={reasonNotes}
                    onChange={(e) => setReasonNotes(e.target.value)}
                  />
                </div>
              </>
            ) : (
              <>
                <div
                  style={{
                    backgroundColor: '#FDF0F0',
                    color: '#B83232',
                    border: '1px solid #FFCDD2',
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    marginBottom: '1rem',
                    fontSize: '0.875rem'
                  }}
                >
                  <strong>Advertencia:</strong> Esta acción marcará la licencia como CANCELADA e inactiva para el cliente, registrándolo en la bitácora.
                </div>

                <div className="form-group">
                  <label className="form-label">Motivo de la Cancelación *</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Ej. Solicitud expresa del cliente, no renovación por cambio de sistema..."
                    value={reasonNotes}
                    onChange={(e) => setReasonNotes(e.target.value)}
                    required
                  />
                </div>
              </>
            )}
          </div>
        )}

        {!actionDone && (
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button
              className={`btn ${mode === 'RENEW' ? 'btn-primary' : 'btn-danger'}`}
              onClick={mode === 'RENEW' ? handleConfirmRenew : handleConfirmCancel}
              style={{ backgroundColor: mode === 'RENEW' ? '#2D6A3F' : '#B83232' }}
            >
              {mode === 'RENEW' ? 'Confirmar Renovación' : 'Confirmar Cancelación'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
