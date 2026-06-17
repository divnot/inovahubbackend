import { db } from "../config/db.js";
import { contactInquiries } from "../drizzle/schema.js";


 export const inovahubdata = async ( name ,email , message )=>{
     await db.insert(contactInquiries).values({name, email , message });
}