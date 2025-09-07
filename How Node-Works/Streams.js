const fs = require('fs');
const server = require('http').createServer();

server.on('request', (req, res) => {
  // Solution 1, in this case: double data store in memory storage 1st Read & store in mem. & then send to the client from the mem. not good for long data and users not happy
  // fs.readFile("test-file.txt", (err, data) => {
  //     if (err) console.log(err);
  //         res.end(data)
  // });

  // Solution 2: Streams in this case: readable stream is much much faster than response i.e. writeable stream its not handle incoming data so fast & this problem is called backpressure
  // const readable = fs.createReadStream("test-file.txt");
  // readable.on("data", chunk => {
  //     res.write(chunk);
  // });
  // readable.on("end", () => {
  //     res.end();
  // });
  // readable.on("error" , err => {
  //     console.log(err);
  //     res.statusCode(500);
  //     res.end("File not found!");
  // });

  //Solution 3
  const readable = fs.createReadStream('test-file.txt');
  readable.pipe(res);
  //readableSource.pipe(writeableDest)
});

server.listen(8000, '127.0.0.1', () => {
  console.log('Listening...');
});
