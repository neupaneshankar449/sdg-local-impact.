
const https = require("https");
const fs = require("fs");
const path = require("path");

const options = {
    key: fs.readFileSync("key.pem"),
    cert: fs.readFileSync("cert.pem")
};

const mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml"
};

const server = https.createServer(options, (req, res) => {
    let filePath = path.join(
        __dirname,
        decodeURIComponent(req.url.split("?")[0])
    );

    if (req.url === "/") {
        filePath = path.join(__dirname, "index.html");
    }

    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403);
        return res.end("Forbidden");
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            return res.end("File not found");
        }

        const contentType =
            mimeTypes[path.extname(filePath)] || "application/octet-stream";

        res.writeHead(200, { "Content-Type": contentType });
        res.end(content);
    });
});

server.listen(8443, "0.0.0.0", () => {
    console.log("HTTPS server running!");
    console.log("https://localhost:8443");
    console.log("https://192.168.1.72:8443");
});
