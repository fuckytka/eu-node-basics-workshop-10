const http = require("http");

const port = Number(process.env.PORT || process.argv[2] || 3000);

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("OK");
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not Found");
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Server listening on port ${port}`);
});
