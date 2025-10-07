// @ts-check
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'contacts.json');
const SEED_FILE = path.join(__dirname, 'contacts.seed.json');

// простые валидаторы
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?\d[\d\s\-()]{7,}$/;

/** Считывает массив контактов из файла */
function readAll() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw new Error('contacts.json должен содержать массив');
    return data;
  } catch (e) {
    throw new Error(`Не удалось прочитать contacts.json: ${e.message}`);
  }
}

/** Перезаписывает файл контактов */
function writeAll(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

/** Возвращает все контакты */
function getAllContacts() {
  return readAll();
}

/**
 * Добавляет новый контакт
 * @param {{id:string,name:string,email:string,phone:string,status:"активный"|"неактивный"}} contact
 */
function addContact(contact) {
  if (!contact || typeof contact !== 'object') {
    throw new Error('contactData обязателен');
  }
  const { id, name, email, phone, status } = contact;

  if (!UUID_V4.test(id)) throw new Error('id должен быть UUID v4');
  if (!name || typeof name !== 'string' || name.length < 2) throw new Error('name некорректен');
  if (!EMAIL_RE.test(email)) throw new Error('email некорректен');
  if (!PHONE_RE.test(phone)) throw new Error('phone некорректен');
  if (!['активный', 'неактивный'].includes(status)) throw new Error('status должен быть "активный" или "неактивный"');

  const list = readAll();
  if (list.some(x => x.id === id)) throw new Error('контакт с таким id уже существует');

  list.push({ id, name, email, phone, status });
  writeAll(list);
  return { ok: true };
}

/** Возвращает только активные контакты */
function findActiveContacts() {
  return readAll().filter(c => c.status === 'активный');
}

/** Вспомогательная: вернуть seed-состояние */
function resetData() {
  fs.copyFileSync(SEED_FILE, DATA_FILE);
}

module.exports = {
  getAllContacts,
  addContact,
  findActiveContacts,
  resetData,
};
