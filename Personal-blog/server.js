const http = require("http");
const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "data", "blog.json");
const server = http.createServer((req , res) => {
        const { pathname } = new URL(req.url, "http://localhost");
    // GET the articles
    if (req.method === "GET" && pathname === "/api/articles") {
        fs.readFile(filePath, "utf8", (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end("Cannot read blog.json");
            }
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(data);
        });
        return;
    }

    // GET the pages, CSS and JS
    if (req.method === "GET") {
        if (pathname === "/" || pathname === "/admin") {
            const folder = pathname === "/" ? "Guest" : "Admin";
            res.writeHead(302, { Location: `/${folder}/index.html` });
            return res.end();
        }

        const requestedFile = path.resolve(__dirname, "." + pathname);
        const allowed = ["Guest", "Admin"].some(folder =>
            requestedFile.startsWith(path.join(__dirname, folder) + path.sep)
        );
        if (!allowed) {
            res.writeHead(403);
            return res.end("Forbidden");
        }

        fs.readFile(requestedFile, (err, content) => {
            if (err) {
                res.writeHead(404);
                return res.end("Page not found");
            }
            const types = {
                ".html": "text/html",
                ".css": "text/css",
                ".js": "text/javascript"
            };
            res.writeHead(200, {
                "Content-Type": types[path.extname(requestedFile)] || "application/octet-stream"
            });
            res.end(content);
        });
        return;
    }
    if (req.method === "DELETE" && req.url === "/api/articles"){
        let body = "";
        req.on("data" , (chunk) => {
            body += chunk ;
        });
        req.on("end" , async () => {
            try {
                const article = JSON.parse(body);
                const data = await fs.promises.readFile(filePath , "utf8");
                const articles = JSON.parse(data);
                const {index} = article;
                articles.splice(index , 1);
                const updatedData = JSON.stringify(articles , null , 2);
                await fs.promises.writeFile(filePath , updatedData , "utf8");
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Article saved to blog.json!" }));
                } catch (err) {
                    console.error(err);
                    res.writeHead(500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: "Failed to update blog.json" }));
                }
            });
        }
    if (req.method === "POST" && req.url === "/api/articles" ){
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", async () => { // Make sure 'async' is here!
            try {
                const article = JSON.parse(body);
                // 1. Read existing blog.json
                const data = await fs.promises.readFile(filePath, "utf8");
                const articles = JSON.parse(data);
                // 2. Add new article
                const { title, content, date } = article;
                articles.push({ title, content, date });
                // 3. Convert back to formatted JSON string
                const updatedData = JSON.stringify(articles, null, 2);
                // 4. Write updated JSON back into blog.json
                await fs.promises.writeFile(filePath, updatedData, "utf8");
                // 5. Send success response to admin.js
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Article saved to blog.json!" }));
            } catch (err) {
                console.error(err);
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Failed to update blog.json" }));
            }
        });
    }
    if (req.method === "PUT" && req.url === "/api/articles"){
        let body = "";
        req.on("data" , (chunk) => {
            body += chunk;
        });
        req.on("end" , async() => {
            try{
                const article = JSON.parse(body);
                const data = await fs.promises.readFile(filePath , "utf-8");
                const articles = JSON.parse(data);
                const {title , content , date , index} = article;
                articles[index] = {title , content , date};
                const updateData = JSON.stringify(articles , null , 2);
                await fs.promises.writeFile(filePath , updateData , "utf8");
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Article saved to blog.json!" }));
                } catch (err) {
                    console.error(err);
                    res.writeHead(500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: "Failed to update blog.json" }));
                }
            });
        }
    });
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});