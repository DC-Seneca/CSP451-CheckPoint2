/**
 * Database module (checkpoint).
 * Implements:
 * - connect()
 * - config pattern using environment variables
 * - simple query() function
 */

// config from environment variables (with defaults)
const config = {
  driver: process.env.DB_DRIVER || "fake",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  name: process.env.DB_NAME || "csp451",
  user: process.env.DB_USER || "user",
  pass: process.env.DB_PASS || "pass"
};

let client = null;

function connect() {
  // For this checkpoint we simulate a connection (no real DB needed)
  client = {
    connected: true,
    driver: config.driver,
    config
  };
  return client;
}

function getClient() {
  if (!client) connect();
  return client;
}

function query(sql = "", params = []) {
  // Fake query response for checkpoint evidence
  const c = getClient();
  return {
    ok: true,
    driver: c.driver,
    sql,
    params,
    rows: []
  };
}

module.exports = { config, connect, getClient, query };

