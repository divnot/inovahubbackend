// import 'dotenv/config';
// import express from 'express';
// import route from './route.js';
// import cors from 'cors';
// import { createServer } from 'node:http';
// import { Server } from 'socket.io';
//  // Automatically loads your environment variables

// const app = express();
// const server = createServer(app)
// const io = new Server(server);
// io.on("connection" , (socket)=>{
//   console.log("user connected ", socket.id)

// })
// const PORT = 5000;
// app.use(cors({
//   origin: "http://localhost:5173",
//   credentials: true
// }));
// // Middleware
// app.use(cors());
// app.use(express.json());




// app.use(route);
// // Start Server

// server.listen(PORT, () => {
//   console.log(`Server is live on http://localhost:${PORT}`);
// });

import 'dotenv/config';
// import { GoogleGenAI } from "@google/genai";
import express from 'express';
import route from './route.js';
import cors from 'cors';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();

// 1. Cleaned up Express Middleware (Removed the duplicate)
app.use(cors({
  origin: "https://my-frontend-site.vercel.app",
  credentials: true
}));
app.use(express.json());

const server = createServer(app);

// 2. FIXED: Passed the CORS options directly into the Socket.io Server constructor
const io = new Server(server, {
  cors: {
    origin: "https://my-frontend-site.vercel.app",
    methods: ["GET", "POST"],
    credentials: true
  }
});

io.on("connection", (socket) => {
  console.log("user connected ", socket.id);

const room = "group";
  socket.on("joinroom", (username)=>{
    console.log("user joined the room " , username)
    socket.join(room)
    socket.to(room).emit("roomnotice" , username);

  })

  socket.on("chatmessage" , (newMessage)=>{
     socket.to(room).emit("chatmessage" , newMessage);
  })

  // Ready for your chat events:
  // socket.on("message", (data) => {
  //   socket.broadcast.emit("message", data);
  // });
});

app.use(route);




// Automatically reads process.env.GEMINI_API_KEY
// const ai = new GoogleGenAI({});

// async function generateText() {
//   try {
//     const response = await ai.models.generateContent({
//       // Use the stable version matching the new SDK framework
//       model: "gemini-2.5-flash", 
//       contents: "hi i m anant sir",
//     });

//     console.log("Gemini Output:", response.text);
//   } catch (error) {
//     console.error("API Error:", error.message);
//   }
// }

// generateText();
// const PORT = 5000;

// server.listen(PORT, () => {
//   console.log(`Server is live on http://localhost:${PORT}`);
// });