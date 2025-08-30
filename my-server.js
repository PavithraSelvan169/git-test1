var http = require('http');
http.createServer(function (req, res) {
res.write('3. Local - Ongoing execution\n\n')
res.write('Hello World from NodeJS!\n\n');

res.end();
}).listen(3000, function(){
console.log("Server running at port 3000");
});
