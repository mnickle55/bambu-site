const http = require("http");
const fs = require("fs");
const path = require("path");
const livereload = require("livereload");

const PORT = Number(process.env.PORT) || 8000;
const LR_PORT = Number(process.env.LR_PORT) || 35729;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const lrServer = livereload.createServer({ port: LR_PORT });
lrServer.watch([
  path.join(ROOT, "index.html"),
  path.join(ROOT, "gtfo-your-phone"),
  path.join(ROOT, "styles.css"),
  path.join(ROOT, "script.js"),
  path.join(ROOT, "assets"),
]);

// Injected only by the local server — not present in the GitHub Pages files.
const LR_SNIPPET = `<script>
(function () {
  var s = document.createElement("script");
  s.src = "http://" + (location.hostname || "localhost") + ":${LR_PORT}/livereload.js?snipver=1";
  document.head.appendChild(s);
})();
</script>`;

function injectLiveReload(html) {
  if (html.includes("livereload.js")) return html;
  if (html.includes("</body>")) {
    return html.replace("</body>", `${LR_SNIPPET}</body>`);
  }
  return html + LR_SNIPPET;
}

function safeJoin(root, requestPath) {
  const decoded = decodeURIComponent(requestPath.split("?")[0]);
  const resolved = path.resolve(root, "." + decoded);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  let filePath = safeJoin(ROOT, req.url === "/" ? "/index.html" : req.url || "/");
  if (!filePath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (statErr, stat) => {
    if (!statErr && stat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const type = MIME[ext] || "application/octet-stream";
      let body = data;

      if (ext === ".html") {
        body = Buffer.from(injectLiveReload(data.toString("utf8")), "utf8");
      }

      res.writeHead(200, { "Content-Type": type });
      res.end(body);
    });
  });
});

function shutdown() {
  server.close();
  if (lrServer && typeof lrServer.close === "function") {
    lrServer.close();
  }
  process.exit(0);
}

process.once("SIGUSR2", shutdown);
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

server.listen(PORT, () => {
  console.log(`Serving http://localhost:${PORT}`);
  console.log(`Live reload on port ${LR_PORT}`);
});
