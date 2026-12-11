const test = require("node:test");
const assert = require("node:assert/strict");
const { NanoRawHttpServer, parseHttpRequest } = require("./http");

test("parseHttpRequest decodes HTTP/1.1 request line, headers, query params, and body", () => {
  const raw =
    "POST /items?sort=asc HTTP/1.1\r\n" +
    "Host: example.local\r\n" +
    "Content-Length: 13\r\n\r\n" +
    '{"ok":true}\r\n';

  const req = parseHttpRequest(raw);
  assert.equal(req.method, "POST");
  assert.equal(req.path, "/items");
  assert.deepEqual(req.query, { sort: "asc" });
  assert.equal(req.headers.host, "example.local");
  assert.equal(req.body.trim(), '{"ok":true}');
});

test("NanoRawHttpServer serves routes over raw node:net TCP sockets", async () => {
  const app = new NanoRawHttpServer().route("GET", "/status", () => ({
    status: 200,
    body: { healthy: true },
  }));

  const srv = await app.listen(0);
  const base = `http://127.0.0.1:${srv.address().port}`;

  const ok = await fetch(`${base}/status`);
  assert.equal(ok.status, 200);
  assert.deepEqual(await ok.json(), { healthy: true });

  const missing = await fetch(`${base}/unknown`);
  assert.equal(missing.status, 404);

  srv.close();
});
