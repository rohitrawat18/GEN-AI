const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")


/**
 *  @name registerUserCotroller
 * @description regisr new user
 * @access public
 */



async function registerUserController(req, res) {
    const { username, email, password } = req.body
    if (!username || !email || !password) {
        return res.status(400).json({
            message: "please provide username , email and password"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{ username }, { email }]
    })
    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "account is already exists with this email address"
        })
    }
    const hash = await bcrypt.hash(password, 10)
    const user = await userModel.create({
        username,
        email,
        password: hash
    })
    const token = jwt.sign({
        id: user._id, username: user.username
    },
        process.env.JWT_SECRET,
        { expiresIn: "5d" }
    )
    res.cookie("token", token)
    return res.status(201).json({
        message: "user registered successfully",
        id: user._id,
        username: user.username,
        email: user.email
    })
}

/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */

async function loginUserController(req, res) {
    try {
        const { email, password } = req.body

        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(400).json({
                message: "no account exists with this email address"
            })
        }
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return res.status(400).json({
                message: "invalid email or password"
            })
        }
        const token = jwt.sign({
            id: user._id, username: user.username
        },
            process.env.JWT_SECRET,
            { expiresIn: "5d" }
        )
        res.cookie("token", token)
        res.status(200).json({
            message: "user loggedin successfully",
            user: {
                id:user._id,
                username:user.username,
                email:user.email
            }
        })
    } catch (err) {
        res.status(500).json({ message: "Internal server error", error: err.message })
    }
}

/**
 * @name LogoutUserController
 * @description logout a user
 * @access private
 */

async function LogoutUserController(req, res){
    const token =req.cookies.token

    if(token){
        await tokenBlacklistModel.create({ token })
    }
     res.clearCookie("token")

     res.status(200).json({
        message: "user logged out successfully"
     })
}

async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id)
    res.status(200).json({
        message:"user details fetched successfully",
        user:{
            id:user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports = { 
    registerUserController,
    loginUserController,
    LogoutUserController,
    getMeController
 }