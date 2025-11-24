console.log("Understand the Http Line-by-line :")

// Import the 'http' module from Node.js core library
// 'createServer' is a method to create an HTTP server
const { createServer } = require('node:http');

// Define the hostname (your local computer address)
const hostname = '127.0.0.1';  // means localhost

// Define the port number on which the server will run
const port = 3000;

// Create the HTTP server
// This function runs every time a request hits the server
const server = createServer((req, res) => {

    // Set the status code of the response (200 = OK)
    res.statusCode = 200;

    // Set the header type (Content-Type tells browser what type of data we send)
    res.setHeader('Content-Type', 'text/plain');

    // Send the actual response body (the text to show)
    res.end('Hello World');
});

// Start the server and listen on defined hostname and port ( The callback runs when server successfully starts )

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });


// -----------------------------------------------------------------------------------
// 🌐 What You Can Do More with req (request) and res (response)
// -----------------------------------------------------------------------------------

// 1. Access URL, Method, and Headers :

const server1 = createServer((req, res) => {
    console.log('URL :', req.url)                 // Routes - /about , /home or /conatct
    console.log('Method :', req.method)           // Http Method - GET , POST , PUT , DELETE
    console.log('Header :', req.headers)          // Browser Details
    console.log('statusCode :', req.statusCode)   // staus code - 1xx , 2xx , 3xx , 4xx , 5xx

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain")
    res.end(`You visited ${req.url} using ${req.method}`)
})

// server1.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

// --------------------------------------------------------------------------------

// 2. Create Routes (like in Express but manually)

const server3 = createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        res.setHeader("Content-Type", "text/html")
        res.end(`My URL is : ${req.url} and method is : ${req.method}`)
    }
    else if (req.url === "/about" && req.method === "GET") {
        res.setHeader("Content-Type", "text/html")
        res.end(`The page you are visiting it's <b>About</b>`)
    }
    else{
        res.end("404 Not Found !!")
    }
})

// server3.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

// --------------------------------------------------------------------------------

// 3. Serve JSON (for APIs) :

const server4 = createServer((req, res) => {
  if (req.url === '/api' && req.method === 'GET') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');

    const obj = {
        name : "Sarv",
        Porf : "Coder",
        Description : "Learning Coding and Making Projects"
    }

    // stringify - converts a JavaScript object or value into a JSON
    res.end(JSON.stringify(obj)) 

    // To convert back from JSON to an object, use:
    // res.end(JSON.parse(obj)); 

  }
})

// server4.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

// =============================================================================

console.log(`
| Feature           | Description                 | Example                         |
| ----------------- | -------------------------   | ------------------------------- |
| req.url           | Get the requested URL       | /about                          |
| req.method        | HTTP method                 | GET, POST                       |
| req.headers       | Client headers              | Browser details, etc.           |
| res.statusCode    | Set response status         | '200', '404'                    |
| res.setHeader()   | Define type of content      | 'text/html', 'application/json' |
| res.end()         | Send final response         | Always end with this            |
| req.on('data)     | Receive data chunks         | For POST requests               |
| req.on('end')     | When all data is received   | Finish processing               |
`)

