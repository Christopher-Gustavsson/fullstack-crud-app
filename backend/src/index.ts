// src/index.ts
import express from "express";
import cors from "cors";
import eventsRouter from "./routes/events";
const PORT = 3001;

const app = express();
app.use(cors());
app.use(express.json());
app.use("/events", eventsRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
