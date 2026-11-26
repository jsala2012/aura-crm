import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || '';

app.use(cors());
app.use(express.json());

// ─────────────────────────────────────────────
// SCHEMAS MONGOOSE
// ─────────────────────────────────────────────

const userSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: 'operador' },
  createdAt: String,
});

const categorySchema = new mongoose.Schema({
  name: { type: String, unique: true },
});

const productSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  name: String,
  code: String,
  description: String,
  priceAmount: String,
  currency: String,
  basePrice: String,
});

const companySchema = new mongoose.Schema({
  id: { type: String, unique: true },
  name: String,
  rut: String,
  email: String,
  phone: String,
  address: String,
  country: String,
  notes: String,
});

const contactSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  companyId: String,
  name: String,
  email: String,
  phone: String,
  role: String,
});

const licenseSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  companyId: String,
  productId: String,
  productName: String,
  quantity: Number,
  startDate: String,
  endDate: String,
  priceAmount: String,
  currency: String,
  price: String,
  statusType: String,
  notes: String,
});

const templateSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  title: String,
  content: String,
  category: String,
});

const attentionSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  companyId: String,
  contactId: String,
  userName: String,
  userEmail: String,
  date: String,
  channel: String,
  notes: String,
  licenseId: String,
});

const User      = mongoose.model('User',      userSchema);
const Category  = mongoose.model('Category',  categorySchema);
const Product   = mongoose.model('Product',   productSchema);
const Company   = mongoose.model('Company',   companySchema);
const Contact   = mongoose.model('Contact',   contactSchema);
const License   = mongoose.model('License',   licenseSchema);
const Template  = mongoose.model('Template',  templateSchema);
const Attention = mongoose.model('Attention', attentionSchema);

// ─────────────────────────────────────────────
// SEED: datos iniciales si la BD está vacía
// ─────────────────────────────────────────────

import {
  initialUsers,
  initialCategories,
  initialProducts,
  initialCompanies,
  initialContacts,
  initialLicenses,
  initialTemplates,
  initialAttentions,
} from './src/data/initialData.js';

async function seedDatabase() {
  const count = await User.countDocuments();
  if (count > 0) return; // Ya hay datos, no hacer nada

  console.log('BD vacía — cargando datos iniciales...');
  await User.insertMany(initialUsers);
  await Category.insertMany(initialCategories.map((name) => ({ name })));
  await Product.insertMany(initialProducts);
  await Company.insertMany(initialCompanies);
  await Contact.insertMany(initialContacts);
  await License.insertMany(initialLicenses);
  await Template.insertMany(initialTemplates);
  await Attention.insertMany(initialAttentions);
  console.log('Datos iniciales cargados correctamente.');
}

// ─────────────────────────────────────────────
// HELPER para convertir docs Mongoose a objetos planos
// ─────────────────────────────────────────────
const toObj = (docs) =>
  docs.map((d) => {
    const o = d.toObject();
    delete o._id;
    delete o.__v;
    return o;
  });

// ─────────────────────────────────────────────
// ENDPOINTS DE API REST
// ─────────────────────────────────────────────

// --- GET /api/data (carga inicial completa) ---
app.get('/api/data', async (req, res) => {
  const [users, categories, products, companies, contacts, licenses, templates, attentions] =
    await Promise.all([
      User.find(),
      Category.find(),
      Product.find(),
      Company.find(),
      Contact.find(),
      License.find(),
      Template.find(),
      Attention.find(),
    ]);
  res.json({
    users: toObj(users),
    categories: categories.map((c) => c.name),
    products: toObj(products),
    companies: toObj(companies),
    contacts: toObj(contacts),
    licenses: toObj(licenses),
    templates: toObj(templates),
    attentions: toObj(attentions),
  });
});

// --- USERS ---
app.get('/api/users', async (req, res) => {
  const users = await User.find();
  res.json(toObj(users));
});

app.post('/api/users', async (req, res) => {
  const exists = await User.findOne({ email: req.body.email.toLowerCase() });
  if (exists) return res.status(400).json({ success: false, message: 'Ya existe un usuario con este correo.' });
  const newUser = new User({
    ...req.body,
    id: `u-${Date.now()}`,
    createdAt: new Date().toISOString().split('T')[0],
  });
  await newUser.save();
  const o = newUser.toObject(); delete o._id; delete o.__v;
  res.json({ success: true, user: o });
});

app.put('/api/users/:id', async (req, res) => {
  await User.updateOne({ id: req.params.id }, { $set: req.body });
  res.json({ success: true });
});

app.delete('/api/users/:id', async (req, res) => {
  await User.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

app.post('/api/users/reset-password', async (req, res) => {
  const { email, newPassword } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(404).json({ success: false, message: 'Correo no registrado.' });
  await User.updateOne({ email: email.toLowerCase() }, { $set: { password: newPassword } });
  res.json({ success: true, message: 'Contraseña restablecida.' });
});

// --- COMPANIES ---
app.post('/api/companies', async (req, res) => {
  const doc = new Company({ ...req.body, id: `c-${Date.now()}` });
  await doc.save();
  const o = doc.toObject(); delete o._id; delete o.__v;
  res.json({ success: true, company: o });
});

app.put('/api/companies/:id', async (req, res) => {
  await Company.updateOne({ id: req.params.id }, { $set: req.body });
  res.json({ success: true });
});

app.delete('/api/companies/:id', async (req, res) => {
  await Company.deleteOne({ id: req.params.id });
  await Contact.deleteMany({ companyId: req.params.id });
  await License.deleteMany({ companyId: req.params.id });
  res.json({ success: true });
});

// --- CONTACTS ---
app.post('/api/contacts', async (req, res) => {
  const doc = new Contact({ ...req.body, id: `ct-${Date.now()}` });
  await doc.save();
  const o = doc.toObject(); delete o._id; delete o.__v;
  res.json({ success: true, contact: o });
});

app.put('/api/contacts/:id', async (req, res) => {
  await Contact.updateOne({ id: req.params.id }, { $set: req.body });
  res.json({ success: true });
});

app.delete('/api/contacts/:id', async (req, res) => {
  await Contact.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

// --- PRODUCTS ---
app.post('/api/products', async (req, res) => {
  const doc = new Product({ ...req.body, id: `prod-${Date.now()}` });
  await doc.save();
  const o = doc.toObject(); delete o._id; delete o.__v;
  res.json({ success: true, product: o });
});

app.put('/api/products/:id', async (req, res) => {
  await Product.updateOne({ id: req.params.id }, { $set: req.body });
  res.json({ success: true });
});

app.delete('/api/products/:id', async (req, res) => {
  await Product.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

// --- LICENSES ---
app.post('/api/licenses', async (req, res) => {
  const doc = new License({ ...req.body, id: `lic-${Date.now()}` });
  await doc.save();
  const o = doc.toObject(); delete o._id; delete o.__v;
  res.json({ success: true, license: o });
});

app.put('/api/licenses/:id', async (req, res) => {
  await License.updateOne({ id: req.params.id }, { $set: req.body });
  res.json({ success: true });
});

app.delete('/api/licenses/:id', async (req, res) => {
  await License.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

// --- TEMPLATES ---
app.post('/api/templates', async (req, res) => {
  const doc = new Template({ ...req.body, id: `tpl-${Date.now()}` });
  await doc.save();
  const o = doc.toObject(); delete o._id; delete o.__v;
  res.json({ success: true, template: o });
});

app.put('/api/templates/:id', async (req, res) => {
  await Template.updateOne({ id: req.params.id }, { $set: req.body });
  res.json({ success: true });
});

app.delete('/api/templates/:id', async (req, res) => {
  await Template.deleteOne({ id: req.params.id });
  res.json({ success: true });
});

// --- CATEGORIES ---
app.post('/api/categories', async (req, res) => {
  const { name } = req.body;
  await Category.updateOne({ name }, { $set: { name } }, { upsert: true });
  res.json({ success: true });
});

app.put('/api/categories', async (req, res) => {
  const { oldName, newName } = req.body;
  await Category.updateOne({ name: oldName }, { $set: { name: newName } });
  await Template.updateMany({ category: oldName }, { $set: { category: newName } });
  res.json({ success: true });
});

app.delete('/api/categories/:name', async (req, res) => {
  await Category.deleteOne({ name: req.params.name });
  res.json({ success: true });
});

// --- ATTENTIONS ---
app.post('/api/attentions', async (req, res) => {
  const doc = new Attention({ ...req.body, id: `att-${Date.now()}` });
  await doc.save();
  const o = doc.toObject(); delete o._id; delete o.__v;
  res.json({ success: true, attention: o });
});

// ─────────────────────────────────────────────
// SERVIR FRONTEND ESTÁTICO
// ─────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'dist')));
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// ─────────────────────────────────────────────
// ARRANCAR SERVIDOR
// ─────────────────────────────────────────────
async function startServer() {
  if (!MONGODB_URI) {
    console.error('ERROR: La variable de entorno MONGODB_URI no está definida.');
    console.error('Configura MONGODB_URI con tu string de conexión de MongoDB Atlas.');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB Atlas');
    await seedDatabase();
    app.listen(PORT, () => {
      console.log(`🚀 Servidor AURA CRM escuchando en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Error conectando a MongoDB:', err);
    process.exit(1);
  }
}

startServer();
