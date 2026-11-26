export const CURRENCIES = [
  { code: 'USD', name: 'Dólares Estadounidenses (US$)', symbol: 'US$', flag: '🇺🇸' },
  { code: 'UYU', name: 'Pesos Uruguayos ($UYU)', symbol: '$UYU', flag: '🇺🇾' },
  { code: 'PYG', name: 'Guaraníes Paraguayos (₲PYG)', symbol: '₲', flag: '🇵🇾' }
];

export const formatCurrency = (amount, currencyCode = 'USD') => {
  if (amount === undefined || amount === null || amount === '') return '';
  
  // Limpiar caracteres no numéricos
  const numericStr = String(amount).replace(/[^0-9.]/g, '');
  const num = parseFloat(numericStr);
  
  if (isNaN(num)) return String(amount);

  const curr = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];

  let formattedNum = '';
  if (currencyCode === 'PYG') {
    // Guaraníes generalmente sin decimales
    formattedNum = Math.round(num).toLocaleString('es-PY');
    return `₲ ${formattedNum} PYG`;
  } else if (currencyCode === 'UYU') {
    formattedNum = num.toLocaleString('es-UY', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    return `$UYU ${formattedNum}`;
  } else {
    // USD
    formattedNum = num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    return `US$ ${formattedNum} USD`;
  }
};
