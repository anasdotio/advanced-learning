import express from "express";
import fileRoutes from "./routes/file.routes.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use("/api/files", fileRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

export default app;
