const { Router } = require('express')
const authController = require("../controllers/auth.controller")
const auth = require("../middlewares/auth.middleware")

const authRouter = Router()

/**
 *  @route POST /API/auth/register
 * @description register a new user
 * @access public
 */

authRouter.post("/register",authController.registerUserController)



authRouter.post("/login", authController.loginUserController)



/**
 * @route get/api/auth/logout
 * @description clear cookies
 * @access public
 */

authRouter.get("/logout", authController.LogoutUserController)

/**
 * @route get /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */

authRouter.get("/get-me", auth, authController.getMeController)

module.exports = authRouter 