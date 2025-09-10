const express = require('express')
const getAuth = require('../middlewares/getAuth')
const User = require('../models/User')
const router = express.Router()
require('dotenv').config()
const { body, validationResult } = require('express-validator')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const jwtSecret = process.env.JWT_SECRET

// Get All Users. Using "api/auth/getAllUsers". Login Required
router.get("/getAllUsers", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1) return res.status(401).json("Not Authorized to Access")

        // Find all Users
        const users = await User.find({ role: 3 }).sort({ createdAt: -1 })

        // Returning response to the client
        return res.status(200).json(users)        
        
    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get All Admins. Using "api/auth/getAllAdmins". Login Required
router.get("/getAllAdmins", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1) return res.status(401).json("Not Authorized to Access")

        // Find all Users
        const users = await User.find({ role: 2 }).sort({ createdAt: -1 })
        
        // Returning response to the client
        return res.status(200).json(users)    

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get Users Count. Using "api/auth/getUsersCount". Login required


// Get Employees Count. Using "api/auth/getEmployeesCount". Login required


// Register User. Using "api/auth/register". No Login required
router.post("/register", 
    [
        body('name', 'Name is required').exists(),
        body('name', 'Name cannot be shorter than 3 characters').isLength({ min: 3 }),
        body('email', 'Email is required').exists(),
        body('email', 'Email should be valid').isEmail(),
        body('phone', 'Phone is required').exists(),
        // body('phone', 'Phone is required').isMobilePhone(),
        body('password', 'Password is required').exists()
    ],
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )
            
            // Destructuring the request
            const { name, email, phone, password } = req.body

            // Check if email already exists
            let user = await User.findOne({ email })

            // If email exists
            if (user) return res.status(400).json("Email already exists")   

            // Creat password hash
            const salt = await bcrypt.genSalt(10)
            const hashedPassword = await bcrypt.hash(password, salt)

            // Register the user
            user = await User.create({
                name: name, 
                email: email, 
                phone: phone,
                password: hashedPassword,
                role: 3
            })

            // Returning response to the client
            return res.status(201).json("User registered successfully!!")      

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Register Admin. Using "api/auth/registerAdmin". Login required


// Login User. Using "api/auth/login". No login required
router.post("/login",
    [
        body('email', 'Email cannot be blank').exists(),
        body('email', 'Email should be valid').isEmail(),
        body('password', 'Password cannot be blank').exists()
    ],
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )

            // Destructuring the request
            const { email, password } = req.body

            // Find user by email
            const user = await User.findOne({ email })

            // Check if user doesn't exists
            if (!user) return res.status(404).json("Username or Password is incorrect")

            // Compare the password with the DB User
            const comparePassword = await bcrypt.compare(password, user.password)
            if (!comparePassword) return res.status(400).json("Username or Password is incorrect")
            
            // Check if user is not an active user
            if (user.status != 1) return res.status(400).json("Contact Support for more details")
            
            // Preparing payload
            const data = {
                user: {
                    id: user.id,
                    role: user.role
                }
            }

            // Signing the token
            const token = jwt.sign(data, jwtSecret)

            // Setting up token in cookies
            res.cookie("token", token, {
                httpOnly: true,
                secure: true,
                sameSite: 'None',
                maxAge: 24 * 60 * 60 * 1000,
                path: "/"
            })

            // Returning response to the client
            return res.status(200).json(token)

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Update Profile. Using "api/auth/updateProfile". Login required
router.put("/updateProfile", 
    // [
    //     body('name', 'Name is required').exists(),
    //     body('name', 'Name cannot be shorter than 3 characters').isLength({ min: 3 }),
    //     body('email', 'Email is required').exists(),
    //     body('email', 'Email should be valid').isEmail(),
    //     body('phone', 'Phone is required').exists(),
    //     body('password', 'Password is required').exists()
    // ],
    getAuth,
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )
            
            // Destructuring the request
            const { name, email, phone, password, address } = req.body
            const { id } = req.user

            // Setup update profile details
            const updatedUser = {}

            // Check which properties to update
            if (name) updatedUser.name = name
            if (email) updatedUser.email = email
            if (phone) updatedUser.phone = phone
            if (password) {
                const salt = await bcrypt.genSalt(10)
                const hashedPassword = await bcrypt.hash(password, salt)
                updatedUser.password = hashedPassword
            }
            if (address) updatedUser.address = address

            // Find and update the user by id
            let user = await User.findByIdAndUpdate(id, { $set: updatedUser }, { $new: true })

            // If user doesn't exists 
            if (!user) return res.status(404).json("User not found")
            
            // Returning response to the client
            return res.status(200).json("User updated successfully!!")      

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Delete User. Using "api/auth/delete/:id". Login required


// Active User. Using "api/auth/active/:id". Login required


// Ban User. Using "api/auth/ban/:id". Login required



module.exports = router