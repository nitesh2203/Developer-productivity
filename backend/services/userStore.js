import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const USER_STORE_PATH = path.join(__dirname, '../data/users.enc');
const SECRET = process.env.USER_STORE_SECRET || 'dev-demo-user-store-secret-only-for-prototype';
const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const TAG_LENGTH = 16;
const HASH_KEY_LENGTH = 64;
const HASH_ITERATIONS = 310000;
const HASH_DIGEST = 'sha256';

const getEncryptionKey = () => crypto.createHash('sha256').update(SECRET).digest();

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

const encryptUsers = (users) => {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, getEncryptionKey(), iv);
  const plaintext = Buffer.from(JSON.stringify(users), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return Buffer.concat([iv, authTag, encrypted]).toString('base64');
};

const decryptUsers = (payload) => {
  if (!payload) return [];
  const buffer = Buffer.from(payload, 'base64');
  if (buffer.length < IV_LENGTH + TAG_LENGTH) return [];

  const iv = buffer.slice(0, IV_LENGTH);
  const authTag = buffer.slice(IV_LENGTH, IV_LENGTH + TAG_LENGTH);
  const encrypted = buffer.slice(IV_LENGTH + TAG_LENGTH);

  const decipher = crypto.createDecipheriv(ALGORITHM, getEncryptionKey(), iv);
  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  return JSON.parse(decrypted.toString('utf8'));
};

const loadUsers = () => {
  if (!fs.existsSync(USER_STORE_PATH)) return [];
  const payload = fs.readFileSync(USER_STORE_PATH, 'utf8');
  if (!payload) return [];

  try {
    return decryptUsers(payload);
  } catch (error) {
    throw new Error('Unable to load user store. The file may be corrupted or the encryption key may be invalid.');
  }
};

const saveUsers = (users) => {
  const payload = encryptUsers(users);
  fs.writeFileSync(USER_STORE_PATH, payload, 'utf8');
};

const hashPassword = (password, salt = null) => {
  const passwordSalt = salt ? Buffer.from(salt, 'hex') : crypto.randomBytes(16);
  const derivedKey = crypto.scryptSync(password, passwordSalt, HASH_KEY_LENGTH, {
    cost: 16384,
    blockSize: 8,
    parallelization: 1,
    maxmem: 32 * 1024 * 1024
  });
  return {
    salt: passwordSalt.toString('hex'),
    hash: derivedKey.toString('hex')
  };
};

const verifyPassword = (password, stored) => {
  if (!stored || !stored.salt || !stored.hash) return false;
  const candidate = hashPassword(password, stored.salt);
  return crypto.timingSafeEqual(Buffer.from(stored.hash, 'hex'), Buffer.from(candidate.hash, 'hex'));
};

export const findUserByEmail = (email) => {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) return null;
  const users = loadUsers();
  return users.find((user) => normalizeEmail(user.email) === normalizedEmail) || null;
};

export const createUser = ({ name, email, password, role = 'user' }) => {
  if (!name || !email || !password) {
    throw new Error('Name, email, and password are required.');
  }

  const normalizedEmail = normalizeEmail(email);
  if (findUserByEmail(normalizedEmail)) {
    throw new Error('Email already registered.');
  }

  const passwordData = hashPassword(password);
  const user = {
    id: `USER-${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: passwordData.hash,
    passwordSalt: passwordData.salt,
    role,
    createdAt: new Date().toISOString()
  };

  const users = loadUsers();
  users.push(user);
  saveUsers(users);
  return user;
};

export const authenticateUser = (email, password) => {
  const user = findUserByEmail(email);
  if (!user) return null;
  const match = verifyPassword(password, { hash: user.passwordHash, salt: user.passwordSalt });
  return match ? user : null;
};
