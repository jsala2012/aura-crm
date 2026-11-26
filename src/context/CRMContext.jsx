import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialProducts,
  initialCompanies,
  initialContacts,
  initialLicenses,
  initialTemplates,
  initialCategories,
  initialAttentions
} from '../data/initialData';
import { formatCurrency } from '../utils/currency';

const CRMContext = createContext();

export const CRMProvider = ({ children }) => {
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('aura_crm_categories');
    return saved ? JSON.parse(saved) : initialCategories;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('aura_crm_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem('aura_crm_companies');
    return saved ? JSON.parse(saved) : initialCompanies;
  });

  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('aura_crm_contacts');
    return saved ? JSON.parse(saved) : initialContacts;
  });

  const [licenses, setLicenses] = useState(() => {
    const saved = localStorage.getItem('aura_crm_licenses');
    return saved ? JSON.parse(saved) : initialLicenses;
  });

  const [templates, setTemplates] = useState(() => {
    const saved = localStorage.getItem('aura_crm_templates');
    return saved ? JSON.parse(saved) : initialTemplates;
  });

  const [attentions, setAttentions] = useState(() => {
    const saved = localStorage.getItem('aura_crm_attentions');
    return saved ? JSON.parse(saved) : initialAttentions;
  });

  // Cargar datos centralizados desde la API
  const fetchAllData = async () => {
    try {
      const res = await fetch('/api/data');
      if (res.ok) {
        const db = await res.json();
        if (db.categories) setCategories(db.categories);
        if (db.products) setProducts(db.products);
        if (db.companies) setCompanies(db.companies);
        if (db.contacts) setContacts(db.contacts);
        if (db.licenses) setLicenses(db.licenses);
        if (db.templates) setTemplates(db.templates);
        if (db.attentions) setAttentions(db.attentions);
      }
    } catch (err) {
      console.log('Usando datos locales:', err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Persistencia local
  useEffect(() => {
    localStorage.setItem('aura_crm_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('aura_crm_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('aura_crm_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('aura_crm_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('aura_crm_licenses', JSON.stringify(licenses));
  }, [licenses]);

  useEffect(() => {
    localStorage.setItem('aura_crm_templates', JSON.stringify(templates));
  }, [templates]);

  useEffect(() => {
    localStorage.setItem('aura_crm_attentions', JSON.stringify(attentions));
  }, [attentions]);

  // CRUD Categorías
  const addCategory = async (categoryName) => {
    const trimmed = categoryName.trim();
    if (!trimmed || categories.includes(trimmed)) return false;
    setCategories((prev) => [...prev, trimmed]);
    try {
      await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmed })
      });
    } catch (err) {}
    return true;
  };

  const updateCategory = async (oldName, newName) => {
    const trimmed = newName.trim();
    if (!trimmed) return false;
    setCategories((prev) => prev.map((cat) => (cat === oldName ? trimmed : cat)));
    setTemplates((prev) =>
      prev.map((tpl) => (tpl.category === oldName ? { ...tpl, category: trimmed } : tpl))
    );
    try {
      await fetch('/api/categories', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ oldName, newName: trimmed })
      });
    } catch (err) {}
    return true;
  };

  const deleteCategory = async (categoryName) => {
    setCategories((prev) => prev.filter((cat) => cat !== categoryName));
    setTemplates((prev) =>
      prev.map((tpl) => (tpl.category === categoryName ? { ...tpl, category: 'General / Atenciones' } : tpl))
    );
    try {
      await fetch(`/api/categories/${encodeURIComponent(categoryName)}`, {
        method: 'DELETE'
      });
    } catch (err) {}
  };

  // CRUD Productos Base
  const addProduct = async (product) => {
    const newProd = {
      ...product,
      id: `prod-${Date.now()}`,
      basePrice: formatCurrency(product.priceAmount, product.currency)
    };
    setProducts((prev) => [newProd, ...prev]);
    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProd)
      });
    } catch (err) {}
  };

  const updateProduct = async (id, updated) => {
    const formattedPrice = formatCurrency(updated.priceAmount, updated.currency);
    const updatedProd = { ...updated, basePrice: formattedPrice };
    
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updatedProd } : p)));
    if (updated.name) {
      setLicenses((prev) =>
        prev.map((lic) => (lic.productId === id ? { ...lic, productName: updated.name } : lic))
      );
    }
    try {
      await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProd)
      });
    } catch (err) {}
  };

  const deleteProduct = async (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
    } catch (err) {}
  };

  // CRUD Empresas
  const addCompany = async (company) => {
    const newComp = { ...company, id: `c-${Date.now()}` };
    setCompanies((prev) => [newComp, ...prev]);
    try {
      await fetch('/api/companies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newComp)
      });
    } catch (err) {}
  };

  const updateCompany = async (id, updated) => {
    setCompanies((prev) => prev.map((c) => (c.id === id ? { ...c, ...updated } : c)));
    try {
      await fetch(`/api/companies/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch (err) {}
  };

  const deleteCompany = async (id) => {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
    setContacts((prev) => prev.filter((ct) => ct.companyId !== id));
    setLicenses((prev) => prev.filter((lic) => lic.companyId !== id));
    try {
      await fetch(`/api/companies/${id}`, { method: 'DELETE' });
    } catch (err) {}
  };

  // CRUD Contactos
  const addContact = async (contact) => {
    const newCt = { ...contact, id: `ct-${Date.now()}` };
    setContacts((prev) => [newCt, ...prev]);
    try {
      await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCt)
      });
    } catch (err) {}
  };

  const updateContact = async (id, updated) => {
    setContacts((prev) => prev.map((ct) => (ct.id === id ? { ...ct, ...updated } : ct)));
    try {
      await fetch(`/api/contacts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch (err) {}
  };

  const deleteContact = async (id) => {
    setContacts((prev) => prev.filter((ct) => ct.id !== id));
    try {
      await fetch(`/api/contacts/${id}`, { method: 'DELETE' });
    } catch (err) {}
  };

  // CRUD Licencias Vendidas
  const addLicense = async (license) => {
    const formattedPrice = formatCurrency(license.priceAmount, license.currency);
    const newLic = {
      ...license,
      quantity: parseInt(license.quantity, 10) || 1,
      price: formattedPrice,
      statusType: license.statusType || 'AUTO',
      id: `lic-${Date.now()}`
    };
    setLicenses((prev) => [newLic, ...prev]);
    try {
      await fetch('/api/licenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLic)
      });
    } catch (err) {}
  };

  const updateLicense = async (id, updated) => {
    const formattedPrice = formatCurrency(updated.priceAmount, updated.currency);
    const updatedLic = {
      ...updated,
      quantity: parseInt(updated.quantity, 10) || 1,
      price: formattedPrice,
      statusType: updated.statusType || 'AUTO'
    };
    setLicenses((prev) => prev.map((lic) => (lic.id === id ? { ...lic, ...updatedLic } : lic)));
    try {
      await fetch(`/api/licenses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedLic)
      });
    } catch (err) {}
  };

  const deleteLicense = async (id) => {
    setLicenses((prev) => prev.filter((lic) => lic.id !== id));
    try {
      await fetch(`/api/licenses/${id}`, { method: 'DELETE' });
    } catch (err) {}
  };

  // CRUD Plantillas
  const addTemplate = async (template) => {
    const newTpl = { ...template, id: `tpl-${Date.now()}` };
    setTemplates((prev) => [newTpl, ...prev]);
    try {
      await fetch('/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTpl)
      });
    } catch (err) {}
  };

  const updateTemplate = async (id, updated) => {
    setTemplates((prev) => prev.map((tpl) => (tpl.id === id ? { ...tpl, ...updated } : tpl)));
    try {
      await fetch(`/api/templates/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch (err) {}
  };

  const deleteTemplate = async (id) => {
    setTemplates((prev) => prev.filter((tpl) => tpl.id !== id));
    try {
      await fetch(`/api/templates/${id}`, { method: 'DELETE' });
    } catch (err) {}
  };

  // Atenciones
  const addAttention = async (attention) => {
    const newAtt = {
      ...attention,
      id: `att-${Date.now()}`,
      date: attention.date || new Date().toISOString()
    };
    setAttentions((prev) => [newAtt, ...prev]);
    try {
      await fetch('/api/attentions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAtt)
      });
    } catch (err) {}
  };

  // Días restantes
  const getDaysRemaining = (endDateStr) => {
    if (!endDateStr) return 999;
    const end = new Date(endDateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    const diffTime = end - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Helper para el estado visual de color
  const getLicenseColorStatus = (license) => {
    const days = getDaysRemaining(license.endDate);

    if (license.statusType === 'RENOVATION' || license.statusType === 'MODIFICATION') {
      return {
        color: 'yellow',
        label: 'En Período de Renovación / Cambios',
        badgeClass: 'badge-warning',
        bgHex: '#FFF5E5',
        borderHex: '#B46C00'
      };
    }

    if (license.statusType === 'ACTIVE' && days > 30) {
      return {
        color: 'green',
        label: `${days} días (Vigente & Ok)`,
        badgeClass: 'badge-success',
        bgHex: '#EAF4EC',
        borderHex: '#2D6A3F'
      };
    }

    if (days <= 0) {
      return {
        color: 'red',
        label: '¡VENCIDA!',
        badgeClass: 'badge-danger',
        bgHex: '#FDF0F0',
        borderHex: '#B83232'
      };
    }

    if (days <= 10) {
      return {
        color: 'red',
        label: `¡Urgente! (${days} días)`,
        badgeClass: 'badge-danger',
        bgHex: '#FDF0F0',
        borderHex: '#B83232'
      };
    }

    if (days <= 30) {
      return {
        color: 'yellow',
        label: `Por vencer (${days} días)`,
        badgeClass: 'badge-warning',
        bgHex: '#FFF5E5',
        borderHex: '#B46C00'
      };
    }

    return {
      color: 'green',
      label: `${days} días vigentes`,
      badgeClass: 'badge-success',
      bgHex: '#EAF4EC',
      borderHex: '#2D6A3F'
    };
  };

  // Licencias por vencer <= 30 días
  const getExpiringLicenses = () => {
    return licenses
      .map((lic) => {
        const days = getDaysRemaining(lic.endDate);
        const company = companies.find((c) => c.id === lic.companyId);
        const companyContacts = contacts.filter((ct) => ct.companyId === lic.companyId);
        const statusInfo = getLicenseColorStatus(lic);
        return {
          ...lic,
          daysRemaining: days,
          company,
          contacts: companyContacts,
          statusInfo
        };
      })
      .filter((lic) => lic.daysRemaining <= 30 || lic.statusInfo.color === 'yellow' || lic.statusInfo.color === 'red')
      .sort((a, b) => a.daysRemaining - b.daysRemaining);
  };

  // Formateador de texto personalizable
  const formatTemplateText = (
    templateContent,
    company,
    contact,
    license,
    daysRemaining,
    customPrice,
    customCurrency,
    customQuantity
  ) => {
    if (!templateContent) return '';
    let result = templateContent;
    
    const finalPrice = customPrice
      ? formatCurrency(customPrice, customCurrency || 'USD')
      : license?.price || 'Precio a convenir';

    const finalCurrency = customCurrency || license?.currency || 'USD';
    const finalQty = customQuantity || license?.quantity || 1;

    result = result.replaceAll('{empresa}', company?.name || 'la empresa');
    result = result.replaceAll('{rut}', company?.rut || 'N/A');
    result = result.replaceAll('{nombre_contacto}', contact?.name || 'Estimado/a cliente');
    result = result.replaceAll('{producto}', license?.productName || 'su producto/licencia');
    result = result.replaceAll('{cantidad}', `${finalQty}`);
    result = result.replaceAll('{fecha_termino}', license?.endDate || 'fecha pactada');
    result = result.replaceAll('{dias_restantes}', daysRemaining !== undefined ? `${daysRemaining}` : '30');
    result = result.replaceAll('{precio}', finalPrice);
    result = result.replaceAll('{moneda}', finalCurrency);
    
    return result;
  };

  return (
    <CRMContext.Provider
      value={{
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        companies,
        addCompany,
        updateCompany,
        deleteCompany,
        contacts,
        addContact,
        updateContact,
        deleteContact,
        licenses,
        addLicense,
        updateLicense,
        deleteLicense,
        templates,
        addTemplate,
        updateTemplate,
        deleteTemplate,
        attentions,
        addAttention,
        getDaysRemaining,
        getLicenseColorStatus,
        getExpiringLicenses,
        formatTemplateText,
        fetchAllData
      }}
    >
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => useContext(CRMContext);
