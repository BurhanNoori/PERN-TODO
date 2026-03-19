const Pool = require('pg').Pool;

// pool is a function

const pool = new Pool({
    user: "postgres",
    password: "M@obileum16",
    host: "localhost",
    port: 5432,
    database: "perntodo"
});

module.exports = pool;