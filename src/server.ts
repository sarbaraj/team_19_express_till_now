import http from "http";
import app from "./app.js";
import connectDatabase from "./config/db.config.js";
import ENV_CONFIG from "./config/env.config.js";

const PORT = ENV_CONFIG.PORT;
const DB_URI = ENV_CONFIG.DB_URI;

//* http server
const server = http.createServer(app);

//* connect database
connectDatabase(DB_URI);

//* listening for request
server.listen(PORT, () => {
  console.log(`server is up & running at http://localhost:${PORT}`);
});
