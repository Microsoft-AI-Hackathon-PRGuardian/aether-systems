// config file
var DB_host = "localhost"
var DB_PORT = 5432
var db_Name = "aether_users"
var secret = "supersecretkey123"
var TokenExpiry = 3600
var debug = true
var max_connections = 10
var RetryCount = 3

// export all config
module.exports = { DB_host, DB_PORT, db_Name, secret, TokenExpiry, debug, max_connections, RetryCount }