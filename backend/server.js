const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const Papa = require("papaparse");

const app = express();

app.use(cors());
app.use(express.json());

// store uploaded files
const upload = multer({ dest: "uploads/" });

let storedData = []; // temporary storage

// ✅ Upload CSV
app.post("/upload", upload.single("file"), (req, res) => {
  try {
        console.log("Upload route hit"); // 👈 DEBUG

    const file = fs.readFileSync(req.file.path, "utf8");

    const parsed = Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
    });

    storedData = parsed.data;

    res.json({
      message: "File uploaded successfully",
      data: storedData,
    });
  } catch (error) {
    res.status(500).json({ error: "File processing failed" });
  }
});

// ✅ Get stored data
app.get("/data", (req, res) => {
  res.json(storedData);
});

// test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});