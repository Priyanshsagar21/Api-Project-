const express = require('express')
const router = express.Router();   // ✅ correct
const authcontroller = require("../controller/auth.controller")


// client routes
router.post("/client/register", authcontroller.registerClient);
router.post("/client/login", authcontroller.loginClient);
router.get("/client/logout", authcontroller.logoutClient);

// skiller routes
router.post("/skiller/register", authcontroller.registerSkiller);
router.post("/skiller/login", authcontroller.loginSkiller);
router.get("/skiller/logout", authcontroller.logoutSkiller);

module.exports = router;
   