// Minimal static file server that mimics how GitHub Pages serves a project
// site: requests under BASE_PATH map to files in OUT_DIR with the prefix
// stripped; anything else (or a path with no matching file) gets 404.html
// with a 404 status, same as GH Pages' custom-404 behavior.
const http = require("http");
const fs = require("fs");
const path = require("path");

const OUT_DIR = process.argv[2] || "./out";
const BASE_PATH = (process.argv[3] || "/ucc-cricket-demo").replace(/\/$/, "");
const PORT = Number(process.argv[4] || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

function send404(res) {
  const notFoundPath = path.join(OUT_DIR, "404.html");
  if (fs.existsSync(notFoundPath)) {
    res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    res.end(fs.readFileSync(notFoundPath));
  } else {
    res.writeHead(404);
    res.end("404 Not Found");
  }
}

function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const candidates = [
    path.join(OUT_DIR, decoded),
    path.join(OUT_DIR, decoded, "index.html"),
    path.join(OUT_DIR, `${decoded}.html`),
  ];
  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(path.resolve(OUT_DIR))) continue;
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return resolved;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const url = req.url || "/";
  if (url !== BASE_PATH && !url.startsWith(`${BASE_PATH}/`) && !url.startsWith(`${BASE_PATH}?`)) {
    return send404(res);
  }
  const rest = url.slice(BASE_PATH.length) || "/";
  const file = resolveFile(rest);
  if (!file) return send404(res);
  const ext = path.extname(file);
  res.writeHead(200, { "content-type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Serving ${OUT_DIR} at http://127.0.0.1:${PORT}${BASE_PATH}/`);
});
