console.log("working with file using Common Js")

// Creating a File:

const fs = require('fs')

console.log("Starting")

// Working Synchronusly (create file than run console.log("Ending"))
// fs.writeFileSync("Sarv.txt" , "Sarv is Good Coder But...")

// Create a File async
fs.writeFile("Sarv2.txt", "What's Happening Here !!", () => console.log("File is Created"))

console.log("Ending")

// Change Content Of The File :

fs.appendFile("Sarv2.txt" , "\n Eat \n Sleep \n Code \n Repeat" , () => console.log("File Updated") )