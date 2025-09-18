//Copy data from existing files using streams
import * as fs from 'node:fs'
import { Readable, Writable, Transform } from 'node:stream'
import { transformStream } from './wordProcessor.js'

export function createTestFile () {
  const readContent = fs.createReadStream('./largeFile.txt')
  const writeContent = fs.createWriteStream('./test.txt')

  //This write small chunks(buffer) of data to the test file one by one
  //It uses event emitter under the hood to send data in chunks to the buffer then to writeable stream
  readContent.on('data', chunk => {
    writeContent.write(chunk)
  })
}


//Creating a custom readable stream using inbuilt stream class
const customReadableStream = new Readable({
    // highWaterMark: 2, //Threshold for the buffer, used to monitor and optimize the buffer
    read(){} //Necessary to implement this method while invoking the constructor
})
console.log(customReadableStream._readableState.highWaterMark)
customReadableStream.push("This is a test string")

customReadableStream.on('data', (chunk) => {
    console.log(chunk)
    customWriteableStream.write(chunk)
})

//Creating custom writable stream
const customWriteableStream = new Writable({
    write(){}
})

// customWriteableStream.write("Hello")
const readStream = fs.createReadStream('./largeFile.txt')
const writeStream = fs.createWriteStream('./test.txt')
readStream.pipe(transformStream).pipe(writeStream)



