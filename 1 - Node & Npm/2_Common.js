console.log("Hey I'm a Common Js");

// Creating a HTTP Server : 

// const { createServer } = require('node:http');
const http = require('node:http'); // Importing HTTP Module Using Common Js

// import http from 'http' // [ Importing HTTP Module Using ES6 ] 

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
// const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html'); // By default is plain
  res.end('<h1>Hello World</h1>');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

