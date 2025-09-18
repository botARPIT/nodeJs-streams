import * as fs from 'node:fs'
import { pipeline } from 'node:stream'

//This is used to write data to a file from terminal
const writeableStream = fs.createWriteStream('./writerWords.txt')
const inputFromTerminal = process.stdin
pipeline(
    inputFromTerminal,
    writeableStream,
    (err) => {
        if(err){
            console.log(err)
        }
    }
)

//Internal working of console.log
const readableStream = fs.createReadStream('./writerWords.txt')
pipeline(
    readableStream,
    process.stdout,
    (err) => {
        if(err){
            console.log(err)
        }
    }
)