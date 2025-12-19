import { createServer } from "node:http";
import { parse, fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { handleRegister } from "./utils/handleUsers.js";
import { serveFile } from "./utils/serveFile.js";

const PORT = process.env.PORT || 5000;

const __dirname = dirname(fileURLToPath(import.meta.url))


const server = createServer((req, res)=>{
     
    const pathnamee = parse(req.url).pathname
    let isGET = req.method === "GET"

    if (isGET && pathnamee === "/") {
    serveFile(res, 'text/html', "index.html", __dirname, 200);

    } else if (isGET && pathnamee === "/register") {
    serveFile(res, 'text/html', "register.html", __dirname, 200);

    } else if (req.method === "POST" && pathnamee === "/register") {
    handleRegister(req, res);

    } else {
    serveFile(res, 'text/html', "404.html", __dirname, 404);
    }


})

server.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
