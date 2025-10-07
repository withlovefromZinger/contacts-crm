# Contacts CRM (минимальный модуль)

Простой модуль на JS с локальным JSON-хранилищем и функциями:
- `getAllContacts()`
- `addContact(contactData)`
- `findActiveContacts()`

## Запуск тестов
```bash
node test.js
```

## UI
```bash
node server.js
# открыть http://localhost:8080
```

## Структура
```
contacts.json
contacts.seed.json
contacts.js
test.js
index.html
ui.js
server.js
README.md
```

## Кратко о трудностях
Изначально ИИ сгенерировал устаревшие сигнатуры и пропустил валидацию входных данных. Через уточняющие промпты добавил проверку UUID/email/phone и исправил запись в файл. Тесты помогли поймать ошибку в `findActiveContacts`.


