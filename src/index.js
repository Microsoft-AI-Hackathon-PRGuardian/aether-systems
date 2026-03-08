var http = require("http")
var auth = require("./auth")
var config = require("./config")

var PORT = 3000
var MAX_BODY_SIZE = 1024 * 1024 // 1 MB

function sendJson(res, statusCode, payload) {
		res.writeHead(statusCode, { "Content-Type": "application/json" })
		res.end(JSON.stringify(payload))
}

// create a server
var server = http.createServer(function(req, res) {
		var body = ""

		// collect the request body data
		req.on("data", function(chunk) {
				body += chunk.toString()

				// basic request body size protection
				if (body.length > MAX_BODY_SIZE) {
						sendJson(res, 413, { error: "Request body too large" })
						req.destroy()
				}
		})

		req.on("end", function() {
				var data = {}

				// parse the body
				if (body.length > 0) {
						try {
								data = JSON.parse(body)
						} catch (e) {
								sendJson(res, 400, { error: "Bad JSON" })
								return
						}
				}

				// health check endpoint
				if (req.url == "/health" && req.method == "GET") {
						sendJson(res, 200, {
								status: "ok",
								debug: config.debug === true
						})
						return
				}

				// route handling
				if (req.url == "/register" && req.method == "POST") {
						var result = auth.register(data.username, data.password, data.email, data.role)

						if (result.success == true) {
								sendJson(res, 201, result)
						} else {
								sendJson(res, 400, result)
						}
				} else if (req.url == "/login" && req.method == "POST") {
						// call the login function then handle result
						auth.login(data.email, data.password)
								.then(function(result) {
										sendJson(res, 200, result)
								})
								.catch(function(err) {
										sendJson(res, 401, err)
								})
				} else if (req.url.startsWith("/user/") && req.method == "GET") {
						// get the id from the url
						var id = parseInt(req.url.split("/")[2], 10)

						if (isNaN(id)) {
								sendJson(res, 400, { error: "Invalid user id" })
								return
						}

						var user = auth.get_user_By_Id(id)

						if (user != null) {
								sendJson(res, 200, user)
						} else {
								sendJson(res, 404, { error: "User not found" })
						}
				} else {
						sendJson(res, 404, { error: "Not found" })
				}
		})

		req.on("error", function() {
				sendJson(res, 500, { error: "Request stream error" })
		})
})

// start the server
server.listen(PORT, function() {
		// print the port
		console.log("Server running on port " + PORT)
		if (config.debug == true) {
				console.log("Debug mode is on")
		}
})