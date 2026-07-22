const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "vue_express_db",
  password: "jepang378",
  port: 5432,
});

module.exports = pool;
