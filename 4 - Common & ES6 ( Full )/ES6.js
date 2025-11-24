// Create a Basic Server :

// import http from 'node:http';

// const port = 3000
// const hostname = '127.0.0.1'

// const server = http.createServer((req , res) => {
// res.writeHead(200, { 'Content-Type': 'text/plain' });
//     res.end('Creating Http Server For My Code')
// })

// server.listen(port , hostname , () => console.log(`Your Server Running at http://${hostname}:${port}/`))

// -----------------------------------------------------------------------------------------------------

// Use of import & export - for values (like function , variables , etc.)

import Object from "./server.js"

console.log(Object)

// -----------------------------------------------------------------------------------------------------

// Important Note :

console.log(`
    In ES6, you cannot use __dirname and __filename directly,
    so we have to create them manually using import.meta.url. `)

// -----------------------------------------------------------------------------------------------------

// Working with file.fs and Path Modules :

console.log("// Create __dirname manually")

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 1. Create and Write File :

console.log(__dirname)                  // c:\SARV CODE\Backend Practice Harry Code\Node & Npm\4 - Common & ES6 ( Full )
console.log(__filename)                 // c:\SARV CODE\Backend Practice Harry Code\Node & Npm\4 - Common & ES6 ( Full )\ES6.js

const FilePath = path.join(__dirname , "Keshav.txt")
const content = fs.writeFileSync(FilePath , "Keshav bhai ka file hai ye !!")
console.log("File Created Successfully at : ", FilePath)

// 2. Read File :

const Read = fs.readFileSync(FilePath ,"utf-8")
console.log(Read)

// 3. Append & Delete File :

const Append = fs.appendFileSync(FilePath , "\n Band kar !!")
console.log("File Updated !")

const Unlink = fs.unlinkSync(FilePath)
console.log("File Deleted")

// 4. Create Folder :

const Folder = path.join(__dirname , "Upload")

if(!fs.existsSync(Folder)){
    fs.mkdirSync(Folder)
    console.log("Folder is Created")
}

// 5. More on Path Module 

let myPath = " c:\\SARV CODE\\Backend Practice Harry Code\\Node & Npm\\4 - Common & ES6 ( Full )\\Keshav.txt"

console.log(path.dirname(myPath))                // c:\SARV CODE\Backend Practice Harry Code\Node & Npm\4 - Common & ES6 ( Full )
console.log(path.basename(myPath))               // Keshav.txt
console.log(path.extname(myPath))                // .txt

// --------------------------------------- The End --------------------------------------