import https from "https";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, "../..");

const options = {
  key: fs.readFileSync(
    path.join(projectRoot, "test/fixtures/keys/agent2-key.pem")
  ),
  cert: fs.readFileSync(
    path.join(projectRoot, "test/fixtures/keys/agent2-cert.pem")
  ),
};

https
  .createServer(options, (req, res) => {
    res.writeHead(200);
    res.end("hello world\n");
  })
  .listen(8000, () => {
    console.log("HTTPS Server running at https://localhost:8000/");
  });
