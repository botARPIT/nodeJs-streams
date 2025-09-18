import {Transform} from 'stream'

//Creating transform stream
export const transformStream = new Transform({
    transform(chunk, encoding, callback){
        console.log('chunk',chunk.toString())
        const transformString = chunk.toString().toUpperCase()
        callback(null, transformString)
    }
})