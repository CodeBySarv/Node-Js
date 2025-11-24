console.log("Hey I'm a ECMAScript");

// Craeting a Server By Using EcmaScript6 [ Use "type" : "module" in json ]

import http from 'http' // [ Importing HTTP Module Using ES6 ]

const hostname = "127.0.0.1"
const port = 3000

const msg = `<h1> I'm a coder...</h1>
<p>Deleting Your Database Now ....</p>
<p>You Fucked upp bruh !!!</p>`

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html")
    res.end(msg)
})

server.listen(port ,hostname,()=> { console.log(`Server running at http://${hostname}:${port}/`)})

