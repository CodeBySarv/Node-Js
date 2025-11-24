import fs from 'fs/promises'
import path from 'path'

// let a = await fs.readFile("Sarv2.txt")

// let b = await fs.appendFile("Sarv2.txt", "\n\n Updated Using the Es-6")

// console.log(a.toString(), b)

// Changes related to File :

let myPath = "c:\\SARV CODE\\Backend Practice Harry Code\\Node & Npm\\Working with Fs & Path\\ES6.js"

// File Extension (.ext)
console.log(path.extname(myPath))   // .js

// Directory (Location)
console.log(path.dirname(myPath))   // c:\SARV CODE\Backend Practice Harry Code\Node & Npm\Working with Fs & Path

// Base (Last File)
console.log(path.basename(myPath))  // ES6.js



