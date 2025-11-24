console.log("It's Callback Helll !!!")

const fs = require('fs')

console.log("Write and Read Files again & again")

// First Callback - File 1
fs.writeFile("Harry1.txt", "First File", () => {
    console.log("Read Now")
    fs.readFile("Harry1.txt", (err, data) =>
        console.log(err, data.toString()))

    // Second CallBack - File 2
    fs.writeFile("Harry2.txt", "Second File", () => {
        console.log("Read Now")
        fs.readFile("Harry2.txt", (err, data) =>
            console.log(err, data.toString()))

        // Third CallBack - File 3
        fs.writeFile("Harry3.txt", "Third File", () => {
            console.log("Read Now")
            fs.readFile("Harry3.txt", (err, data) =>
                console.log(err, data.toString()))

            // Four CallBack - File 4
            fs.writeFile("Harry4.txt", "Fourth File", () => {
                console.log("Read Now")
                fs.readFile("Harry4.txt", (err, data) =>
                    console.log(err, data.toString()))
            })
        })
    })
})