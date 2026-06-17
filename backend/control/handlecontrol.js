import { inovahubdata } from "../model/database.js";


export const contact = async(req , res )=>{
    console.log("this is backed data",req.body);
    const data = req.body
    console.log("this is body data " ,data.name);
const  inovahub = await inovahubdata(data.name , data.email , data.message)    
    
}