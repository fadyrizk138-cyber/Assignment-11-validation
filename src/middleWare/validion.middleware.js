import { BadRequestException } from "../common/Utils/response/error.response.js"
import { signup} from "../modules/auth/auth.validation.js"
import { Schema } from "mongoose"



export const validation = (schema) =>{


    return (req, res, next) => {
        console.log(schema)
        const keys =Object.keys(schema)||[]
        console.log({keys})
        const errors=[];
        

        for(const key of keys){
            console.log(key)
            console.log({schema:schema[key],data:req[key]})
        const validationResult = schema[key].validate(req[key].body,{abortEarly:false})
        
        if (validationResult.error) {
            errors.push({key ,details:validationResult.error.details?.map(ele=>{
                return{message:ele.message,path:ele.path}
            })})
        }
        if (errors.length) {
            throw BadRequestException({message:'invalid validion' ,extra:validationResult.error})
            
        }
        
    }
        next()

    }}