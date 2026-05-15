const http = require("http");

const port = Number(process.env.PORT || process.argv[2] || 3000);

const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function send(res, statusCode, headers, body = "") {
  res.writeHead(statusCode, { ...securityHeaders, ...headers });
  res.end(body);
}

function handleRequest(req, res) {
  if (req.method === "OPTIONS" && req.url === "/health") {
    send(res, 204, {});
    return;
  }

  if (req.method === "GET" && req.url === "/health") {
    send(
      res,
      200,
      { "Content-Type": "application/json; charset=utf-8" },
      JSON.stringify({ ok: true })
    );
    return;
  }

  if (req.method === "GET" && req.url === "/boom") {
    throw new Error("Simulated internal error");
  }

  send(res, 404, { "Content-Type": "text/plain; charset=utf-8" }, "Not Found");
}

const server = http.createServer((req, res) => {
  try {
    handleRequest(req, res);
  } catch (err) {
    console.error(err);
    send(
      res,
      500,
      { "Content-Type": "text/plain; charset=utf-8" },
      "Internal Server Error"
    );
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Server listening on port ${port}`);
});
