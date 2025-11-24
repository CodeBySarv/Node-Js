// Create a Basic Server :

// const http = require('http');

// const port = 3000
// const hostname = '127.0.0.1'

// const server = http.createServer((req , res) => {
// res.writeHead(200, { 'Content-Type': 'text/plain' });
// res.end('Creating Http Server For My Code')
// })

// server.listen(port , hostname , () => console.log(`Your Server Running at http://${hostname}:${port}/`))

// -----------------------------------------------------------------------------------------------------

// Use of require & module.export - for import & export values (like function , variables , etc.)

const obj = require('./server.js')

console.log(obj)

// -----------------------------------------------------------------------------------------------------

// Working with file.fs and Path Modules 

// 1. Create and Write a File :

const fs = require('fs');
const path = require('path');

const FilePath = path.join(__dirname, 'Harry.txt')        // Check Directory & Add file in it : Harry.txt

fs.writeFileSync(FilePath, "Hello I'm Learning Coding From CodeWithHarry") // writes a file synchronously.
console.log("File Created Successfully at : ", FilePath)

// 2. Read File :

const content = fs.readFileSync(FilePath, 'utf-8')
console.log("File Content :", content)
// const content = fs.readFileSync(FilePath)
// console.log("File Content :", content.toString())

// 3. Append and Delete a File :

const append = fs.appendFileSync(FilePath, "\n Working on Projects Also")
console.log("Updated File :", append)  // Shows Undefined 
console.log("File Updated.", content)  // Shows Older Changes [ Not Working ]
console.log("File Updated.")

// 4. Delete File (Unlink) :

fs.unlinkSync(FilePath)
console.log("File Deleted.")

// 5. Create Folder :

const FolderPath = path.join(__dirname, "Upload")

if (!fs.existsSync(FolderPath)) {                        // Check Existance
    fs.mkdirSync(FolderPath)                            // Create Folder
    console.log("Folder Created", FolderPath)
} else {
    console.log("Folder has already Created.")
}

console.log(__dirname)                // Folder Name.
console.log(__filename)               // Folder Name with Current File also.

// You Can Only Use __filename or __dirname in Common Js.
