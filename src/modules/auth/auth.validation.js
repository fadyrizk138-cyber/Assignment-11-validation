import joi from "joi";


export const login =joi.object().keys({

    email:joi.string().email({minDomainSegments:2 , maxDomainSegments:4 ,tlds:{allow:['com','net','edu']}}).required(),
    password:joi.string().pattern(new RegExp(/^(?=.*[a-z]){1,}(?=.*[A-Z]){1,}(?=.*\d){1,}(?=.*\W){1,}[\w\W\d]{8,25}$/)).required(),
   
  }).required()



export const signup ={
        body: login.append({
    username:joi.string().pattern(new RegExp(/^[A-Z]{1}[a-z]{1,24}\s[A-Z]{1}[a-z]{1,24}/)).required(),
    email:joi.string().email({minDomainSegments:2 , maxDomainSegments:4 ,tlds:{allow:['com','net','edu']}}).required(),
    phone:joi.string().pattern(new RegExp(/^(02|2|\+2)?01[0-25]\d{8}$/)),
    password:joi.string().pattern(new RegExp(/^(?=.*[a-z]){1,}(?=.*[A-Z]){1,}(?=.*\d){1,}(?=.*\W){1,}[\w\W\d]{8,25}$/)).required(),
    confirmPassword:joi.string().valid(joi.ref("password")).required()

}).required(),
params:joi.object().keys({
  lang:joi.string().valid("ar","en").required()
}).required()
}
