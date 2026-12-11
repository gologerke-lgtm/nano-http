# NanoHTTP — Zero-Dependency Node.js Raw TCP HTTP/1.1 Parser & Server

A wire-level HTTP/1.1 request parser, response serializer, and TCP socket router built directly on `node:net` without `node:http`.

## Architecture & Modules
- **Wire Codec & TCP Router (`http.js`)**: `parseHttpRequest()`, `formatHttpResponse()`, and `NanoRawHttpServer` handling CRLF framing, `Content-Length` buffering, URL query decoding, and JSON serialization.
- **Automated Regression Suite (`http.test.js`)**: `node:test` verification validating raw wire frame parsing and live TCP request/response round-trips.
