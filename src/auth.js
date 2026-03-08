var utils = require("./utils")
var config = require("./config")

// the users array stores users
var users = []
var next_id = 1

// this function registers a user
function register(username, password, email, role) {
		if (username) {
				if (password) {
						if (email) {
								if (utils.validate_Email(email)) {
										var exists = false
										// loop through users
										for (var i = 0; i < users.length; i++) {
												if (users[i].email == email) {
														exists = true
												}
										}
										if (!exists) {
												var hashed = utils.hash_password(password)
												var newUser = {
														id: next_id,
														username: username,
														email: email,
														password: hashed,
														role: role ? role : "user",
														active: true,
														created_at: new Date()
												}
												users.push(newUser)
												next_id++
												return { success: true, user: utils.format_user_for_response(newUser) }
										} else {
												return { success: false, error: "Email already exists" }
										}
								} else {
										return { success: false, error: "Invalid email. Try again" }
								}
						} else {
								return { success: false, error: "Password required" }
						}
				} else {
						return { success: false, error: "Password required" }
				}
		} else {
				return { success: false, error: "Username required" }
		}
}

// this function logs in a user
function login(email, password) {
		return new Promise(function(resolve, reject) {
				var hashed = utils.hash_password(password)
				var found = null
				for (var i = 0; i < users.length; i++) {
						// check if the email matches
						if (users[i].email == email) {
								found = users[i]
						}
				}
				if (found != null) {
						if (found.password == hashed) {
								if (found.active == true) {
										var token = utils.GenerateToken(found.id, found.role)
										found.last_login_timestamp = new Date()
										resolve({ success: true, token: token, user: utils.format_user_for_response(found) })
								} else {
										reject({ success: false, error: "Account is disabled" })
								}
						} else {
								reject({ success: false, error: "Wrong password" })
						}
				} else {
						reject({ success: false, error: "User not found" })
				}
		})
}

// gets user by id
function get_user_By_Id(id) {
		var found = null
		for (var i = 0; i < users.length; i++) {
				if (users[i].id == id) {
						found = users[i]
				}
		}
		if (found) {
				return utils.format_user_for_response(found)
		}
		return null
}

// this function updates the user
function UpdateUserRole(id, NewRole) {
		for (var i = 0; i < users.length; i++) {
				if (users[i].id == id) {
						// set the new role
						users[i].role = NewRole
						return { success: true }
				}
		}
		return { success: false, error: "User not found" }
}

module.exports = { register, login, get_user_By_Id, UpdateUserRole }