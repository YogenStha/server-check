const express = require("express");
const PORT = process.env.on || 8000;

const app = express();

app.get("/health", (req, res) => {
  res.json({
    message: "Health Status",
    date: new Date().toDateString(),
  });
});

app.listen(PORT, () => {
  console.log("server is running ......");
});
