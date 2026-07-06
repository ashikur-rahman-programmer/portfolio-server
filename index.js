// const dns = require("node:dns");
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const PORT = process.env.PORT || 5000;
const app = express();
// const { ObjectId } = require("mongodb");

app.use(
  cors({
    credentials: true,
    origin: [process.env.CLIENT_URL],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("portfolio website is running fine!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
