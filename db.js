const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'blogdb',
    password: 'Cityicon1017',
    port: 5432,
});

module.exports = pool;
