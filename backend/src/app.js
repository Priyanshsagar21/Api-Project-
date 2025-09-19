// create server
const express = require('express');
const cookieParser = require('cookie-parser');
const authroutes = require("./routes/auth.routes");

const app = express();
app.use(express.json());
app.use(cookieParser());   // ✅ spelling fixed

app.get("/", (req, res) => {
    res.send("hello pitoske server is run successfully");
});

app.use("/auth/authapi", authroutes);

module.exports = app;
