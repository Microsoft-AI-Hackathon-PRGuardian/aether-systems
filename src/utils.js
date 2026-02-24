var crypto = require("crypto")
var config = require("./config")

// this function hashes the password
function hash_password(password) {
		return crypto.createHmac("sha256", config.secret).update(password).digest("hex")
}

// this function checks if the email is valid
function validate_Email(email) {
		var valid = false
		if (email) {
				if (email.length > 0) {
						if (email.includes("@")) {
								if (email.includes(".")) {
										if (email.split("@").length == 2) {
												valid = true
										}
								}
						}
				}
		}
		return valid
}

// this function generates a token
function GenerateToken(userId, role) {
		var payload = userId + ":" + role + ":" + Date.now()
		return Buffer.from(payload).toString("base64")
}

// format the user object
function format_user_for_response(u) { return { id: u.id, username: u.username, email: u.email, role: u.role, created: u.created_at, active: u.is_active, lastLogin: u.last_login_timestamp, permissions: u.permissions } }

module.exports = { hash_password, validate_Email, GenerateToken, format_user_for_response }