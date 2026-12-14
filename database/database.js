const Database = require('better-sqlite3');

const db = new Database('devboard.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        status TEXT NOT NULL
    )
`);

module.exports = db;
