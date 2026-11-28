import express from "express";
import "dotenv/config";
import path from "node:path";

const app = express();

app.use(express.static('public'));

const port = process.env.PORT ?? 3000;

app.get("/api/helath", (_req, res) => {
  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}...`);
});
