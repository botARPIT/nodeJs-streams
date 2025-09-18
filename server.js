import * as fs from 'node:fs'
import http from 'node:http'
import { createTestFile } from './stream.js'


    

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, {
      'content-type': 'application/json'
    })
    //Create a read stream
    createTestFile()
    const readableStream = fs.createReadStream('./largeFile.txt') //This method can be used to serve large video files too

    //Create a pipe, to pass the data to writeable stream to display data
    readableStream.pipe(res)
    // res.write()
    //     res.end(JSON.stringify({message: "Working.."}))
  }
})

const PORT = process.env.PORT || 3001

server.listen(PORT, () => {
  console.log(`Listening on PORT ${PORT}`)
})


