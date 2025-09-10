const express = require('express')
const getAuth = require('../middlewares/getAuth')
const Report = require('../models/Report')
const { body, validationResult } = require('express-validator')
const router = express.Router()

// Get All Reports. Using "api/report/getAll". Login required


// Get Pending Reports. Using "api/report/getPending". Login required


// Get All by User. Using "api/report/getAllByUser". Login required
router.get("/getAllByUser", getAuth, async (req, res) => {
    try {
        // Check if not a User
        if (req.user.role != 3) return res.status(401).json("Not authorized to access")

        // Destructuring user id from request
        const { id } = req.user

        // Find all reports by user
        const reports = await Report.find({ reporter: id, isActive: 1 }).sort({ createdAt: -1 })

        // Returning response to the client
        return res.status(200).json( reports )

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get One. Using "api/report/getOne/:id". Login required
router.get("/getOne/:id", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 2 && req.user.role != 3) return res.status(401).json("Not authorized to access")

        // Destructuring the id from request
        const { id } = req.params

        // Find by ID
        const report = await Report.findById(id)

        if (!report) return res.status(404).json("Report not found")

        // Returning response to the client
        return res.status(200).json(report)
        
    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Add Report. Using "api/report/add". Login required
router.post("/add", 
    [
        body('title', 'Title is required').exists(),
        body('category', 'Category must be selected').exists(),
        body('subCategory', 'Sub category must be selected').exists(),
        body('description', 'Description is required').exists(),
        body('description', 'Description cannot be shorter than 20 characters').isLength({ min: 20 }),
        body('priority', 'Priority is required').exists()
    ],
    getAuth,
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )

            // If not a reporter
            if (req.user.role != 3) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { title, category, subCategory, description, priority } = req.body
            const { id } = req.user

            // Prepare a Status Array
            const status = [
                { 
                    statusType: "Pending",
                    description: "Report submitted successfully"
                }
            ]

            // Create a report
            const report = await Report.create({
                title: title,
                category: category,
                subCategory: subCategory,
                description: description,
                priority: priority,
                status: status,
                reporter: id
            })

            // Returning response to the client
            return res.status(200).json("Report submitted successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Update Report. Using "api/report/update/:id". Login required
router.put("/update/:id", 
    // [
    //     body('title', 'Title is required').exists(),
    //     body('category', 'Category must be selected').exists(),
    //     body('subCategory', 'Sub category must be selected').exists(),
    //     body('description', 'Description is required').exists(),
    //     body('description', 'Description is required').isLength({ min: 20 }),
    //     body('priority', 'Priority is required').exists()
    // ],
    getAuth,
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )

            // If not a reporter
            if (req.user.role != 3) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { title, subCategory, description } = req.body
            const { id } = req.params

            // Check if report exists and valid
            let report = await Report.findById(id)

            if (!report) return res.status(404).json("Report not found")
            if (report.status.length > 1) return res.status(400).json("No Edit Access")

            // Prepare updated report
            const updatedReport = {}

            if (title) updatedReport.title = title
            if (subCategory) updatedReport.subCategory = subCategory
            if (description) updatedReport.description = description
            
            // Find report and update
            report = await Report.findByIdAndUpdate(id, { $set: updatedReport }, { $new: true })

            // Returning response to the client
            return res.status(200).json("Report updated successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Delete Report. Using "api/report/delete/:id". Login required
router.put("/delete/:id", getAuth, async (req, res) => {
    try {
        // If not a reporter
        if (req.user.role != 3) return res.status(401).json("Not authorized to access")

        // Destructuring the id from request
        const { id } = req.params

        // Prepare deleted report
        const deletedReport = { isActive: 0 }
        
        // Find report and update
        const report = await Report.findByIdAndUpdate(id, { $set: deletedReport }, { $new: true })

        // If report not found
        if (!report) return res.status(404).json("Report not found")

        // Returning response to the client
        return res.status(200).json("Report deleted successfully !!")

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Update Status. Using "api/report/updateStatus/:id". Login required


// Get Reports Count. Using "api/report/getReportsCount". Login required


// Get Pending Reports Count. Using "api/report/getPendingCount". Login required


// Get In-Progress Report Count. Using "api/report/getInProgressCount". Login required


// Get Resolved Count. Using "api/report/getResolvedCount". Login required


// Get Reports Statistics. Using "api/report/getStatistics". Login required




module.exports = router