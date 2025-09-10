const express = require('express')
const router = express.Router()

// Controllers Here
const User = require('../controllers/User')

// Base Routes Here
router.use("/auth", User)


module.exports = router