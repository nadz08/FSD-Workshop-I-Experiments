# Experiment 3: Creating a Basic HTTP Server Using Node.js

- **Course Outcome:** CO3
- **Knowledge Level:** K3
- **Curriculum Exp. No.:** 3

## Aim

Create a basic HTTP server using `http.createServer()`, respond with `"Hello World"`, and return appropriate response headers and status code.

## Objectives

- Explain client-server communication over HTTP.
- Create an HTTP server and handle incoming requests.
- Send an HTTP status code (`200 OK`), response headers (`Content-Type`, `X-Workshop`), and response body.

## Files

- `server.js` — Basic Node.js HTTP server listening on port `3000`.
- `package.json` — Node.js project configuration (`npm start` runs `node server.js`).

## Steps to Run

1. Start the server:
   ```bash
   cd Experiment-03-HTTP-Server
   node server.js
   ```
   *(Or run `npm start`.)*
2. Open `http://localhost:3000` in a browser, Postman, or probe with `curl -i http://localhost:3000`.
3. Stop the server with `Ctrl + C`.

## Actual Output

Terminal:
```text
Server running at http://localhost:3000
```

HTTP Response (`curl -i http://localhost:3000`):
```text
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
X-Workshop: FSD-Workshop-I
...

Hello World
```

Output screenshot: [`../output/Experiment-03.png`](../output/Experiment-03.png)

## Result

Successfully created a basic HTTP server using Node.js's built-in `http` module, verified it responds with status `200 OK`, `Content-Type: text/plain; charset=utf-8`, custom header `X-Workshop: FSD-Workshop-I`, and body `Hello World`.
