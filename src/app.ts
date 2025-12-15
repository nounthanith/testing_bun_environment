import express from "express";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json("Hello, World!");
});

app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

app.use("/api/auth", (await import("./routes/auth.route.js")).default);

export default app;
