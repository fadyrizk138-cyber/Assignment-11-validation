import { Router } from 'express'
import {  signup, login } from './auth.service.js';
import { BadRequestException, successResponse } from '../../common/Utils/index.js';
import { validation } from '../../middleWare/validion.middleware.js';

const router = Router(); 
router.post("/signup", validation(validation.signup) ,async (req, res, next) => {
   

    const account = await signup(req.body)
    return successResponse ({res, status:201 , data:{account}})
})


router.post("/login",validation(validation.signup), async (req, res, next) => {
    console.log(`${req.protocol}://${req.host}`)
    
    const account = await login(req.body ,`${req.protocol}://${req.host}` )
    
    return successResponse ({res, status:201 , data:{account}})
})



export default router