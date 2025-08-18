const express = require("express");
const router = express.Router();
const User = require("../models/user");
const { userLogin, userSignUp, getUser } = require("../controllers/user");

router.post("/signup", userSignUp);
router.post("/login", userLogin);
router.post("/user/:id", getUser);

module.exports = router;
