# Node.js Streams Learning Repository

A comprehensive exploration of Node.js streams concepts, from basic file operations to advanced stream patterns. This repository demonstrates practical implementations of readable, writable, and transform streams with real-world use cases.

## 📚 What You'll Learn

- **Stream Fundamentals**: Understanding how streams work under the hood
- **File Operations**: Efficient handling of large files using streams
- **Custom Streams**: Creating your own readable, writable, and transform streams
- **Stream Composition**: Combining multiple streams using pipes and pipelines
- **Performance Optimization**: Buffer management and memory-efficient processing
- **Error Handling**: Graceful error handling in stream pipelines

## 🗂️ Project Structure

```
├── server.js          # HTTP server demonstrating file streaming
├── stream.js          # Basic stream operations and custom stream examples
├── wordProcessor.js   # Transform stream implementation
├── fileWriter.js      # Terminal input/output stream handling
├── largeFile.txt      # Test file for streaming operations
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ (using ES modules)
- Basic understanding of JavaScript and Node.js

### Installation
```bash
git clone <your-repo-url>
cd nodejs-streams-learning
npm init -y  # Optional: if you want to add dependencies later
```

### Running the Examples

1. **Start the HTTP Server**
   ```bash
   node server.js
   ```
   Visit `http://localhost:3001` to see file streaming in action

2. **Run Stream Examples**
   ```bash
   node stream.js
   ```

3. **Try the Word Processor**
   ```bash
   node wordProcessor.js
   ```

4. **Interactive File Writer**
   ```bash
   node fileWriter.js
   ```
   Type text in terminal - it gets written to file and displayed back

## 📖 Code Examples & Concepts

### 1. HTTP File Streaming (`server.js`)
Demonstrates how to stream large files over HTTP without loading them entirely into memory:

```javascript
const readableStream = fs.createReadStream('./largeFile.txt')
readableStream.pipe(res) // Stream directly to HTTP response
```

**Key Concepts:**
- Memory-efficient file serving
- Backpressure handling
- Non-blocking I/O operations

### 2. Custom Streams (`stream.js`)

#### Custom Readable Stream
```javascript
const customReadableStream = new Readable({
    read(){} // Required implementation
})
customReadableStream.push("Data to stream")
```

#### Custom Writable Stream
```javascript
const customWriteableStream = new Writable({
    write(chunk, encoding, callback) {
        // Process the chunk
        callback() // Signal completion
    }
})
```

**Key Concepts:**
- `highWaterMark`: Buffer size configuration
- `objectMode`: For streaming objects instead of strings/buffers
- Event-driven architecture using EventEmitter

### 3. Transform Streams (`wordProcessor.js`)
Process data as it flows through the stream:

```javascript
export const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        const transformedData = chunk.toString().toUpperCase()
        callback(null, transformedData)
    }
})
```

**Key Concepts:**
- Data transformation in real-time
- Maintaining stream flow
- Encoding handling

### 4. Stream Pipelines (`fileWriter.js`)
Robust stream composition with error handling:

```javascript
pipeline(
    process.stdin,           // Source
    transformStream,         // Transform (optional)
    fs.createWriteStream(),  // Destination
    (err) => {
        if (err) console.error('Pipeline failed:', err)
        else console.log('Pipeline succeeded')
    }
)
```

**Key Concepts:**
- Error propagation
- Automatic cleanup
- Memory leak prevention

## 🔧 Stream Types Covered

### Readable Streams
- **Purpose**: Source of data
- **Examples**: File reading, HTTP requests, database queries
- **Key Methods**: `read()`, `push()`, `pipe()`

### Writable Streams
- **Purpose**: Destination for data
- **Examples**: File writing, HTTP responses, database writes
- **Key Methods**: `write()`, `end()`, `destroy()`

### Transform Streams
- **Purpose**: Modify data as it passes through
- **Examples**: Compression, encryption, data parsing
- **Key Methods**: `transform()`, `flush()`

### Duplex Streams
- **Purpose**: Both readable and writable
- **Examples**: TCP sockets, WebSocket connections
- **Use Case**: Bidirectional communication

## ⚡ Performance Benefits

1. **Memory Efficiency**: Process large files without loading into memory
2. **Non-blocking**: Asynchronous processing allows other operations
3. **Backpressure**: Automatic flow control prevents memory overflow
4. **Composability**: Chain operations without intermediate storage

## 🎯 Real-World Applications

### For System Monitoring (Your Use Case)
```javascript
// Efficient log writing
const logStream = fs.createWriteStream('./metrics.log', { flags: 'a' })
const metricsTransform = new Transform({
    transform(chunk, encoding, callback) {
        const formatted = JSON.stringify({
            ...JSON.parse(chunk),
            timestamp: new Date().toISOString()
        }) + '\n'
        callback(null, formatted)
    }
})

// Pipeline: metrics → format → file
pipeline(metricsSource, metricsTransform, logStream, handleError)
```

### Other Use Cases
- **File Processing**: CSV parsing, log analysis
- **HTTP Streaming**: Large file uploads/downloads
- **Data Pipelines**: ETL operations
- **Real-time Processing**: Live data transformation

## 🐛 Common Pitfalls & Solutions

1. **Memory Leaks**: Always use `pipeline()` instead of manual piping
2. **Error Handling**: Implement error handlers to prevent crashes
3. **Backpressure**: Don't ignore `write()` return values
4. **Stream Cleanup**: Properly destroy streams when done

## 🔍 Advanced Topics to Explore Next

- **Async Iterators**: Modern alternative to streams
- **Stream Composition**: Complex multi-stream pipelines
- **Custom Stream Classes**: Extending base stream classes
- **Performance Monitoring**: Measuring stream throughput
- **Stream Testing**: Unit testing stream operations

## 📚 Resources

- [Node.js Streams Documentation](https://nodejs.org/api/stream.html)
- [Stream Handbook](https://github.com/substack/stream-handbook)
- [Understanding Streams](https://nodejs.dev/learn/nodejs-streams)

## 🚀 Next Steps

This knowledge forms the foundation for implementing efficient logging, file processing, and real-time data handling in production applications. Consider exploring:

1. **Stream-based logging systems**
2. **File processing pipelines**
3. **Real-time data transformation**
4. **HTTP streaming APIs**

---

*Built while learning Node.js streams for implementing efficient logging in a system monitoring application.*