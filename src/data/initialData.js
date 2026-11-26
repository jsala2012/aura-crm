export const initialUsers = [
  {
    id: 'u-1',
    name: 'Carlos Administrador',
    email: 'admin@auracrm.com',
    password: 'admin123',
    role: 'admin',
    createdAt: '2026-01-10'
  },
  {
    id: 'u-2',
    name: 'María Operaciones',
    email: 'operador@auracrm.com',
    password: 'user123',
    role: 'operador',
    createdAt: '2026-02-15'
  }
];

export const initialCategories = [
  'Cotizaciones',
  'Vencimientos & Alertas',
  'Promociones & Ventas',
  'Administración & Facturación',
  'General / Atenciones'
];

export const initialProducts = [
  {
    id: 'prod-1',
    name: 'Licencia TeamViewer / Control Remoto',
    code: 'SKU-TV-01',
    description: 'Acceso remoto corporativo para soporte técnico y administración de servidores.',
    priceAmount: '650',
    currency: 'USD',
    basePrice: 'US$ 650 USD'
  },
  {
    id: 'prod-2',
    name: 'Sistema ERP Enterprise',
    code: 'SKU-ERP-02',
    description: 'Sistema integral de gestión de inventarios, proyectos y recursos corporativos.',
    priceAmount: '1250',
    currency: 'USD',
    basePrice: 'US$ 1.250 USD'
  },
  {
    id: 'prod-3',
    name: 'Módulo CRM Aura Avanzado',
    code: 'SKU-CRM-03',
    description: 'Gestión comercial, contactos, atenciones y seguimiento de clientes.',
    priceAmount: '45000',
    currency: 'UYU',
    basePrice: 'UYU $45.000'
  },
  {
    id: 'prod-4',
    name: 'Suite Facturación Electrónica',
    code: 'SKU-FAC-04',
    description: 'Conexión directa para emisión de facturas y documentos tributarios.',
    priceAmount: '7500000',
    currency: 'PYG',
    basePrice: '₲ 7.500.000 PYG'
  }
];

export const initialCompanies = [
  {
    id: 'c-1',
    name: 'Constructora del Norte SpA',
    rut: '76.890.123-K',
    email: 'contacto@constructoranorte.cl',
    phone: '+56987654321',
    address: 'Av. Libertador 450, Santiago',
    country: 'Chile',
    notes: 'Facturar a nombre de Constructora del Norte SpA. Horario de contacto preferente 9:00 a 13:00 hrs. Pago a 30 días.'
  },
  {
    id: 'c-2',
    name: 'Inversiones Santa María Ltda',
    rut: '77.123.456-7',
    email: 'finanzas@santamaria.cl',
    phone: '+56912345678',
    address: 'Calle San Martín 1290, Concepción',
    country: 'Uruguay',
    notes: 'Enviar facturas electrónicas antes del día 20 de cada mes a nombre de la empresa. Contactar siempre a Ana Silva vía WhatsApp.'
  },
  {
    id: 'c-3',
    name: 'Minera del Pacífico S.A.',
    rut: '96.543.210-5',
    email: 'compras@pacificominera.cl',
    phone: '+56933445566',
    address: 'Camino Mina El Sol Km 12, Antofagasta',
    country: 'Paraguay',
    notes: 'Facturación especial requiere número de Orden de Compra previa. Contacto administrativo urgente solo vía correo corporativo.'
  }
];

export const initialContacts = [
  {
    id: 'ct-1',
    companyId: 'c-1',
    name: 'Juan Pérez',
    email: 'juan.perez@constructoranorte.cl',
    phone: '+56987654321',
    role: 'Gerente de Adquisiciones'
  },
  {
    id: 'ct-2',
    companyId: 'c-2',
    name: 'Ana María Silva',
    email: 'asilva@santamaria.cl',
    phone: '+56912345678',
    role: 'Jefa de Sistemas & TI'
  },
  {
    id: 'ct-3',
    companyId: 'c-3',
    name: 'Roberto Gómez',
    email: 'rgomez@pacificominera.cl',
    phone: '+56933445566',
    role: 'Encargado de Licencias & Software'
  }
];

const today = new Date();

const dateInDays = (days) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

const dateInMonthsAgo = (months) => {
  const d = new Date(today);
  d.setMonth(d.getMonth() - months);
  return d.toISOString().split('T')[0];
};

// Licencias vendidas con cantidad de puestos contratados y estado semáforo
export const initialLicenses = [
  {
    id: 'lic-1',
    companyId: 'c-1',
    productId: 'prod-1',
    productName: 'Licencia TeamViewer / Control Remoto',
    quantity: 3, // 3 puestos TeamViewer
    startDate: dateInMonthsAgo(11),
    endDate: dateInDays(8), // ROJO: <=10 días
    priceAmount: '1950',
    currency: 'USD',
    price: 'US$ 1.950 USD',
    statusType: 'AUTO',
    notes: 'Contratadas 3 licencias para equipo técnico de terreno'
  },
  {
    id: 'lic-2',
    companyId: 'c-2',
    productId: 'prod-3',
    productName: 'Módulo CRM Aura Avanzado',
    quantity: 1, // 1 puesto
    startDate: dateInMonthsAgo(11),
    endDate: dateInDays(22), // AMARILLO: entre 11 y 30 días (Renovación)
    priceAmount: '45000',
    currency: 'UYU',
    price: 'UYU $45.000',
    statusType: 'RENOVATION',
    notes: 'Renovación y modificación de licencias en negociación con Ana Silva'
  },
  {
    id: 'lic-3',
    companyId: 'c-3',
    productId: 'prod-4',
    productName: 'Suite Facturación Electrónica',
    quantity: 2, // 2 puestos
    startDate: dateInMonthsAgo(6),
    endDate: '2026-12-15', // VERDE: Vigente
    priceAmount: '7500000',
    currency: 'PYG',
    price: '₲ 7.500.000 PYG',
    statusType: 'ACTIVE',
    notes: 'Soporte 24/7 incluido para 2 sucursales'
  }
];

export const initialTemplates = [
  {
    id: 'tpl-cotiz-1',
    title: 'Cotización Oficial de Licencia / Servicio',
    content: 'Estimado/a {nombre_contacto} de {empresa}, le adjuntamos la cotización solicitada para {cantidad} unidades de la licencia "{producto}": Monto total {precio}. Esta propuesta tiene validez por 15 días. Quedamos atentos a sus comentarios.',
    category: 'Cotizaciones'
  },
  {
    id: 'tpl-1',
    title: 'Aviso de Vencimiento de Licencia (30 Días)',
    content: 'Hola {nombre_contacto} de {empresa}, le saludamos de Aura CRM. Le recordamos que sus {cantidad} licencia(s) de "{producto}" vencen en {dias_restantes} días (el {fecha_termino}). No pierda la continuidad de su servicio.',
    category: 'Vencimientos & Alertas'
  },
  {
    id: 'tpl-2',
    title: 'Oferta Especial de Renovación Anticipada',
    content: 'Estimado/a {nombre_contacto}, para {empresa} tenemos un 15% de descuento en la renovación de sus {cantidad} licencia(s) de "{producto}" (Valor promocional: {precio}). ¿Podemos agendar una llamada breve?',
    category: 'Promociones & Ventas'
  }
];

export const initialAttentions = [
  {
    id: 'att-1',
    companyId: 'c-2',
    contactId: 'ct-2',
    userName: 'Carlos Administrador',
    userEmail: 'admin@auracrm.com',
    date: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    channel: 'WhatsApp',
    notes: 'Se notificó a Ana Silva sobre renovación de 1 licencia CRM.',
    licenseId: 'lic-2'
  }
];
