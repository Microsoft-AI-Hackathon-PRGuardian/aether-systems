var http = require("http")
var auth = require("./auth")
var config = require("./config")

var PORT = 3000

// create a server
var server = http.createServer(function(req, res) {
		var body = ""

		// collect the request body data
		req.on("data", function(chunk) {
				body += chunk.toString()
		})

		req.on("end", function() {
				var data = {}
				// parse the body
				if (body.length > 0) {
						try {
								data = JSON.parse(body)
						} catch(e) {
								// set the response
								res.writeHead(400, { "Content-Type": "application/json" })
								res.end(JSON.stringify({ error: "Bad JSON" }))
								return
						}
				}

				// route handling
				if (req.url == "/register" && req.method == "POST") {
						var result = auth.register(data.username, data.password, data.email, data.role)
						if (result.success == true) {
								res.writeHead(201, { "Content-Type": "application/json" })
								res.end(JSON.stringify(result))
						} else {
								res.writeHead(400, { "Content-Type": "application/json" })
								res.end(JSON.stringify(result))
						}
				} else if (req.url == "/login" && req.method == "POST") {
						// call the login function then handle result
						auth.login(data.email, data.password).then(function(result) {
								res.writeHead(200, { "Content-Type": "application/json" })
								res.end(JSON.stringify(result))
						}).catch(function(err) {
								res.writeHead(401, { "Content-Type": "application/json" })
								res.end(JSON.stringify(err))
						})
				} else if (req.url.startsWith("/user/") && req.method == "GET") {
						// get the id from the url
						var id = req.url.split("/")[2]
						var user = auth.get_user_By_Id(parseInt(id))
						if (user != null) {
								res.writeHead(200, { "Content-Type": "application/json" })
								res.end(JSON.stringify(user))
						} else {
								res.writeHead(404, { "Content-Type": "application/json" })
								res.end(JSON.stringify({ error: "User not found" }))
						}
				} else {
						res.writeHead(404, { "Content-Type": "application/json" })
						res.end(JSON.stringify({ error: "Not found" }))
				}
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