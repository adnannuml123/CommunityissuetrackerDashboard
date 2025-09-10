const express = require('express')
const router = express.Router()
const { body, validationResult } = require('express-validator')
const getAuth = require('../middlewares/getAuth')
const Notice = require('../models/Notice')

// Get All Notices. Using "api/notice/getAll". Login required


// Get All Active. Using "api/notice/getAllActive". Login required
router.get("/getAllActive", getAuth, async (req, res) => {
    try {
        // If not a reporter
        if (req.user.role != 3) return res.status(401).json("Not authorized to access")

        // Find all active
        const notices = await Notice.find({ isActive: 1 }).sort({ createdAt: -1 })

        // Return response to the client
        return res.status(200).json(notices)

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})


// Get One by Id. Using "api/notice/getOne/:id". Login required


// Create Notice. Using "api/notice/add". Login required
router.post("/add",
    [
        body('title', 'Title cannot be blank').exists(),
        body('description', 'Description cannot be blank').exists()
    ],
    getAuth, 
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )
            
            // If not an admin
            if (req.user.role != 1) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { title, description } = req.body

            // Create notice
            const notice = await Notice.create({
                title: title,
                description: description
            })

            // Return response to the client
            return res.status(200).json("Notice added successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Update Notice. Using "api/notice/update/:id". Login required


// Active Notice. Using "api/notice/active/:id". Login required


// Inactive Notice. Using "api/notice/inactive/:id". Login required


module.exports = router