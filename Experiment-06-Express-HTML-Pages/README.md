# Experiment 6: Express Server Serving Multiple HTML Pages

- **Course Outcome:** CO3
- **Knowledge Level:** K3
- **Curriculum Exp. No.:** 6

## Aim

Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the Node.js `fs` module (`fs/promises`).

## Objectives

- Create an Express application using ES modules.
- Define routes for different URL paths (`/`, `/about`, `/contact`).
- Asynchronously read and send HTML files using `readFile()` from `fs/promises` and handle unknown routes with status `404`.

## Files

- `server.js` — Express server using `readFile()` to serve HTML pages from `public/`.
- `public/index.html` — Home Page (`/`).
- `public/about.html` — About Page (`/about`).
- `public/contact.html` — Contact Page (`/contact`).
- `package.json` — ES module configuration (`"type": "module"`) and `express` dependency.

## Steps to Run

```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```

Open in a browser:
- `http://localhost:3000/` → Home Page
- `http://localhost:3000/about` → About Page
- `http://localhost:3000/contact` → Contact Page
- `http://localhost:3000/services` → `Page not found` (`404`)

## Output Screenshot

[`../output/Experiment-06.png`](../output/Experiment-06.png)

## Result

Successfully created an Express.js server that asynchronously reads and serves separate HTML files for `/`, `/about`, and `/contact` using `fs/promises`, returning `404 Page not found` for unknown routes.
