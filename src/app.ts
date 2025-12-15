import express from "express";
import dotenv from "dotenv";

dotenv.config({quiet: true});

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

export default app;
