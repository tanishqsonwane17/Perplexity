const express = require('express')
const router = express.Router()
const validate = require('../middlewares/validation.middleware')
const authController = require('../controller/auth.controller')
router.post('/register', validate.registerUserValidation, authController.registerUser)

module.exports = router