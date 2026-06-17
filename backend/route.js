
import { Router } from "express";
import { contact } from "./control/handlecontrol.js";

const route = Router();




route.get('/', (req, res) => {
//   res.json({ message: "Backend is running beautifully with ES Modules! 🚀" });
res.send("okau loaded ")
});
route.post("/contact" , contact)

export default route;