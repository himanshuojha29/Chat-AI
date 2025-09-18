const express = require("express");
const authController = require('../controllers/auth.controller')
const validation = require('../middlewares/validation.middleware')

const router = express.Router();


router.post("/register",validation.registerUserValidation,authController.registerUser )
router.post("/login",validation.loginUserValidation,authController.loginUser )
router.post("/logout",authController.logout )


module.exports = router