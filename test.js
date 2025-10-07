const { getAllContacts, addContact, findActiveContacts, resetData } = require('./contacts');
const crypto = require('crypto');

function uuidv4() {
  return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
    (c ^ crypto.randomBytes(1)[0] & 15 >> c / 4).toString(16)
  );
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function run() {
  try {
    resetData();

    const all = getAllContacts();
    assert(Array.isArray(all) && all.length >= 6, 'getAllContacts: ожидается массив длиной >= 6');

    const id = uuidv4();
    const before = getAllContacts().length;
    addContact({
      id,
      name: 'Test User',
      email: 'test.user@example.com',
      phone: '+7 912 000-00-00',
      status: 'активный',
    });
    const after = getAllContacts().length;
    assert(after === before + 1, 'addContact: элемент должен добавляться');

    const actives = findActiveContacts();
    assert(actives.length > 0 && actives.every(c => c.status === 'активный'), 'findActiveContacts: все должны быть активными');

    console.log('OK: все тесты прошли');
    process.exit(0);
  } catch (e) {
    console.error('FAIL:', e.message);
    process.exit(1);
  }
}

run();
