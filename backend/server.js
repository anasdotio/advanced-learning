import "dotenv/config";
import app from "./src/app.js";
import { createServer } from "http";
import { initSocket } from "./src/socket/index.js";

const PORT = process.env.PORT || 8000;

const httpServer = createServer(app);

initSocket(httpServer);

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
