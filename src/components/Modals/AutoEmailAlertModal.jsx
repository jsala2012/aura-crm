import React, { useState } from 'react';
import { X, Mail, CheckCircle2, AlertTriangle, ShieldCheck, UserCheck } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';
import { useAuth } from '../../context/AuthContext';

export const AutoEmailAlertModal = ({ isOpen, onClose }) => {
  const { getExpiringLicenses, addAttention } = useCRM();
  const { users, currentUser } = useAuth();

  const [sentSuccess, setSentSuccess] = useState(false);

  if (!isOpen) return null;

  const expiringList = getExpiringLicenses();
  const targetUserEmails = users.map((u) => u.email).join(', ');

  // Construcción del contenido del correo automático interno
  const subject = `[ALERTA URGENTE AURA CRM] ${expiringList.length} licencia(s) vencerán en menos de 30 días`;

  let bodyLines = [
    `ESTIMADOS USUARIOS DEL CRM (${users.map((u) => u.name).join(', ')}):`,
    ``,
    `Se ha detectado automáticamente que las siguientes ${expiringList.length} licencia(s) están a punto de vencer (30 días o menos) o ya se encuentran vencidas:`,
    `--------------------------------------------------`
  ];

  expiringList.forEach((lic, idx) => {
    bodyLines.push(
      `${idx + 1}. EMPRESA: ${lic.company?.name || 'Cliente'} (RUT: ${lic.company?.rut || 'N/A'})`
    );
    bodyLines.push(`   - LICENCIA/PRODUCTO: ${lic.productName}`);
    bodyLines.push(`   - FECHA CADUCIDAD: ${lic.endDate} (${lic.daysRemaining <= 0 ? 'VENCIDA HACE ' + Math.abs(lic.daysRemaining) + ' DÍAS' : 'FALTAN ' + lic.daysRemaining + ' DÍAS'})`);
    bodyLines.push(`   - MONTO: ${lic.price || 'N/A'}`);
    bodyLines.push(`   - NOTAS DE FACTURACIÓN: ${lic.company?.notes || 'Sin observaciones'}`);
    bodyLines.push(`--------------------------------------------------`);
  });

  bodyLines.push(
    `Por favor, ingresen a la plataforma Aura CRM para revisar el registro de atenciones o contactar directamente a los clientes vía WhatsApp u Outlook.`
  );
  bodyLines.push(
    `Enlace directo: http://localhost:5173/`
  );

  const emailBody = bodyLines.join('\n');

  const handleSendToAllUsers = () => {
    if (expiringList.length === 0) {
      alert('No hay licencias por vencer en este momento.');
      return;
    }

    const mailtoUrl = `mailto:${encodeURIComponent(targetUserEmails)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Abrir Outlook / cliente predeterminado con todos los usuarios en destinatarios
    window.location.href = mailtoUrl;

    // Registrar la notificación en la Bitácora de Atenciones
    addAttention({
      companyId: expiringList[0]?.companyId || '',
      contactId: '',
      licenseId: expiringList[0]?.id || '',
      userName: 'Sistema CRM Automático',
      userEmail: currentUser?.email || 'sistema@auracrm.com',
      date: new Date().toISOString(),
      channel: 'Alerta Automática por Correo a Usuarios CRM',
      notes: `Notificación de vencimiento a 30 días enviada por correo a los usuarios del CRM (${targetUserEmails}) para ${expiringList.length} licencias por vencer.`
    });

    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '720px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Mail size={20} color="#B8864E" />
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>
              Notificación Automática por Correo a Usuarios del CRM
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} color="#7A6E60" />
          </button>
        </div>

        {sentSuccess ? (
          <div style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <CheckCircle2 size={54} color="#2D6A3F" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: '#2D6A3F', fontSize: '1.3rem', marginBottom: '0.5rem' }}>
              ¡Correo de Alerta Automática Enviado a Usuarios!
            </h3>
            <p style={{ color: '#7A6E60' }}>
              Se ha abierto el cliente de correo predeterminado y la notificación ha quedado registrada en la bitácora del CRM.
            </p>
          </div>
        ) : (
          <div className="modal-body">
            <div
              style={{
                backgroundColor: '#FFF5E5',
                border: '1px solid #FFE0B2',
                borderRadius: '12px',
                padding: '1rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}
            >
              <AlertTriangle size={24} color="#B46C00" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '0.875rem', color: '#8A5200' }}>
                <strong>Detección Automática de Vencimientos:</strong> Se han encontrado <strong>{expiringList.length}</strong> licencias que caducan en menos de 30 días. Este módulo genera un correo para notificar a todos los usuarios registrados en la plataforma.
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <UserCheck size={16} color="#B8864E" /> Destinatarios (Usuarios del CRM):
              </label>
              <div
                style={{
                  backgroundColor: '#F9F5EF',
                  border: '1px solid #E6DCCE',
                  borderRadius: '8px',
                  padding: '0.6rem 0.9rem',
                  fontSize: '0.85rem',
                  color: '#332B23',
                  fontWeight: 600
                }}
              >
                {targetUserEmails}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Asunto del Correo Automático</label>
              <input
                type="text"
                className="form-input"
                value={subject}
                readOnly
                style={{ backgroundColor: '#F9F5EF' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Vista Previa del Contenido del Correo Interno</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: '160px', fontFamily: 'monospace', fontSize: '0.825rem', backgroundColor: '#F9F5EF' }}
                value={emailBody}
                readOnly
              />
            </div>
          </div>
        )}

        {!sentSuccess && (
          <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button
              type="button"
              className="btn btn-outlook"
              onClick={handleSendToAllUsers}
              style={{ gap: '0.5rem' }}
            >
              <Mail size={17} />
              <span>Enviar Correo de Alerta a Todos los Usuarios</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
