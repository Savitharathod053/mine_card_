import express from 'express';
import cors from 'cors';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'gallery.json');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const PORT = Number(process.env.PORT || 3001);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'shivaramkajal2026';
const TOKEN_SECRET =
  process.env.TOKEN_SECRET ||
  crypto.createHash('sha256').update(`sk-royal-${ADMIN_PASSWORD}`).digest('hex');

const DEFAULT_CATEGORIES = [
  { id: 'couple-portraits', name: 'Couple portraits', coverPhotoId: null, order: 0 },
  { id: 'family-memories', name: 'Family memories', coverPhotoId: null, order: 1 },
  { id: 'candid-moments', name: 'Candid moments', coverPhotoId: null, order: 2 },
  { id: 'wedding-celebrations', name: 'Wedding celebrations', coverPhotoId: null, order: 3 },
];

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = { categories: DEFAULT_CATEGORIES, photos: [] };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      categories:
        Array.isArray(parsed.categories) && parsed.categories.length > 0
          ? parsed.categories
          : DEFAULT_CATEGORIES,
      photos: Array.isArray(parsed.photos) ? parsed.photos : [],
    };
  } catch {
    return { categories: DEFAULT_CATEGORIES, photos: [] };
  }
}

function writeDb(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
}

function readContentOverrides() {
  if (!fs.existsSync(CONTENT_FILE)) return {};
  try {
    return JSON.parse(fs.readFileSync(CONTENT_FILE, 'utf8')) || {};
  } catch {
    return {};
  }
}

function writeContentOverrides(data) {
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(data).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const verified = verifyToken(token);
  if (!verified || verified.role !== 'admin') {
    return res.status(401).json({ error: 'Admin authentication required.' });
  }
  next();
}

const ALLOWED_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const EXT_BY_MIME = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = EXT_BY_MIME[file.mimetype] || path.extname(file.originalname).toLowerCase() || '.jpg';
    const unique = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
    cb(null, unique);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024, files: 30 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, JPEG, PNG, and WEBP images are supported.'));
    }
  },
});

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

app.get('/api/gallery', (_req, res) => {
  const db = readDb();
  const categories = [...db.categories].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const photos = [...db.photos].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  res.json({ categories, photos });
});

app.get('/api/content', (_req, res) => {
  res.json(readContentOverrides());
});

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  if (typeof password !== 'string' || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid admin passcode.' });
  }
  const token = signToken({
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });
  res.json({ token });
});

app.get('/api/admin/verify', requireAdmin, (_req, res) => {
  res.json({ ok: true });
});

app.patch('/api/admin/content', requireAdmin, (req, res) => {
  const current = readContentOverrides();
  const next = { ...current, ...(req.body || {}) };
  writeContentOverrides(next);
  res.json(next);
});

app.post('/api/admin/categories', requireAdmin, (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  if (!name) return res.status(400).json({ error: 'Category name is required.' });
  const db = readDb();
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const id = db.categories.some((c) => c.id === slug)
    ? `${slug}-${crypto.randomBytes(2).toString('hex')}`
    : slug || `cat-${Date.now()}`;
  const category = { id, name, coverPhotoId: null, order: db.categories.length };
  db.categories.push(category);
  writeDb(db);
  res.status(201).json({ category });
});

app.patch('/api/admin/categories/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const cat = db.categories.find((c) => c.id === id);
  if (!cat) return res.status(404).json({ error: 'Category not found.' });
  if (typeof req.body?.name === 'string' && req.body.name.trim()) cat.name = req.body.name.trim();
  if ('coverPhotoId' in (req.body || {})) cat.coverPhotoId = req.body.coverPhotoId || null;
  writeDb(db);
  res.json({ category: cat });
});

app.post('/api/admin/photos', requireAdmin, upload.array('photos', 30), (req, res) => {
  const files = req.files || [];
  if (!files.length) return res.status(400).json({ error: 'Please select at least one image.' });

  const db = readDb();
  const categoryId =
    typeof req.body?.categoryId === 'string' && db.categories.some((c) => c.id === req.body.categoryId)
      ? req.body.categoryId
      : db.categories[0]?.id || 'engagement';

  const caption = typeof req.body?.caption === 'string' ? req.body.caption.trim() : '';
  const description = typeof req.body?.description === 'string' ? req.body.description.trim() : '';
  let nextOrder = db.photos.reduce((max, p) => Math.max(max, p.order ?? 0), -1) + 1;

  const created = files.map((file) => {
    const photo = {
      id: `photo-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`,
      url: `/uploads/${file.filename}`,
      filename: file.filename,
      categoryId,
      caption,
      description,
      featured: false,
      order: nextOrder++,
      createdAt: new Date().toISOString(),
    };
    db.photos.push(photo);
    return photo;
  });

  writeDb(db);
  res.status(201).json({ photos: created });
});

app.patch('/api/admin/photos/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const photo = db.photos.find((p) => p.id === id);
  if (!photo) return res.status(404).json({ error: 'Photo not found.' });
  if (typeof req.body?.caption === 'string') photo.caption = req.body.caption.trim();
  if (typeof req.body?.description === 'string') photo.description = req.body.description.trim();
  if (typeof req.body?.categoryId === 'string' && db.categories.some((c) => c.id === req.body.categoryId)) {
    photo.categoryId = req.body.categoryId;
  }
  if (typeof req.body?.featured === 'boolean') photo.featured = req.body.featured;
  if (typeof req.body?.order === 'number') photo.order = req.body.order;
  writeDb(db);
  res.json({ photo });
});

app.post('/api/admin/photos/reorder', requireAdmin, (req, res) => {
  const orderedIds = Array.isArray(req.body?.orderedIds) ? req.body.orderedIds : null;
  if (!orderedIds) return res.status(400).json({ error: 'orderedIds array is required.' });
  const db = readDb();
  const orderMap = new Map(orderedIds.map((id, idx) => [id, idx]));
  db.photos.forEach((p) => {
    if (orderMap.has(p.id)) p.order = orderMap.get(p.id);
  });
  db.photos.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  writeDb(db);
  res.json({ photos: db.photos });
});

app.delete('/api/admin/photos/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const idx = db.photos.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Photo not found.' });
  const [removed] = db.photos.splice(idx, 1);
  db.categories.forEach((c) => {
    if (c.coverPhotoId === id) c.coverPhotoId = null;
  });
  writeDb(db);
  if (removed.filename) {
    const filePath = path.join(UPLOADS_DIR, path.basename(removed.filename));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
  res.json({ deletedId: id });
});

app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || 'Request failed.' });
});

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Shivaram & Kajal Royal Wedding Server listening on http://127.0.0.1:${PORT}`);
});
