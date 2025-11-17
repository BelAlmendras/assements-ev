/**
 * 🚀 AssessmentServer - versión simple y moderna
 * Levanta un JSON Server y confirma que los datos se cargaron correctamente.
 */

import { createRequire } from "module";
import fs from "fs";
const require = createRequire(import.meta.url);
const jsonServer = require("json-server");

const PORT = process.env.PORT || 3000;
const DB_FILE = "./db.json";

// 🧩 Verificar que el archivo db.json exista y leer su contenido
let data;
try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    data = JSON.parse(raw);
    console.log(`📦 Data loaded correctly (${data.users?.length || 0} users)`);
} catch (error) {
    console.error("❌ Error reading db.json:", error.message);
    process.exit(1);
}

// 🌐 Crear y configurar el servidor
const server = jsonServer.create();
const router = jsonServer.router(DB_FILE);
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(router);

// 🚀 Iniciar el servidor
server.listen(PORT, () => {
    console.log("✅ JSON Server running");
    console.log(`🌐 http://localhost:${PORT}/users`);
    console.log("📡 Ready to receive GET, POST, DELETE requests");
});
