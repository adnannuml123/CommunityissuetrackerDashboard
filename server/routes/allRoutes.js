const express = require('express')
const router = express.Router()

// Controllers Here
const User = require('../controllers/User')
const Report = require('../controllers/Report')

// Base Routes Here
router.use("/auth", User)
router.use("/report", Report)


module.exports = router