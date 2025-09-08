const {body, validationResult} = require('express-validator')

function validateResult(req,res,next){
    const erros = validationResult(req)
    if(!erros.isEmpty()){
        return res.status(400).json({errors: erros.array()})
    }
    next()
}

const registerUserValidation = [
    body('username').isString().isLength({min: 3}).withMessage('Username must be at least 3 characters long'),
    body('email').isEmail().withMessage('Email is not valid'),
    body('password').isString().isLength({min: 8}).withMessage('Password must be at least 8 characters long'),
    body('fullName.firstName').isString().isLength({min: 3}).withMessage('First name must be at least 3 characters long'),
    body('fullName.lastName').isString().isLength({min: 3}).withMessage('Last name must be at least 3 characters long'),

    validateResult
]
;
module.exports = {
    registerUserValidation
}