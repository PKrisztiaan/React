const express = require('express')
const cors = require('cors')

const server = express()
const PORT = 3000

server.use(cors())
server.use(express.json())


server.get('/harmadik', (req, res) => {
    res.status(200).json({data: ["a ","ciganyokat "]}).end()
})

server.get('/negyedik', (req, res) => {
    res.status(200).json({data: {image:"https://f02b185e81.clvaw-cdnwnd.com/21fbf175082e92c5711782103d8a3269/200000764-3794e37950/alma2.jpeg?ph=f02b185e81",list: ["Első ","Második ","Harmadik ","Negyedik "]}}).end()
})


server.listen(PORT, () => {console.log("A szerver fut " + PORT + "-on")})