import React, { useState, useRef, useEffect } from 'react';
import { connectWS } from './ws';

export default function ChatApp() {
  // State for user authentication
  const socket = useRef(null);
  const [username, setUsername] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  
  // State for chat messaging
  const [typedMessage, setTypedMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'System', text: 'Welcome to the InovaHub community chat! 👋', timestamp: '10:00 AM', isSystem: true },
    { id: 2, sender: 'Sarah', text: 'Hey everyone! Glad to be here.', timestamp: '10:02 AM', isSystem: false },
  ]);

  const messagesEndRef = useRef(null);
  useEffect(()=>{
    socket.current = connectWS();
    socket.current.on("roomnotice" , (username)=>{
        console.log("user joined the group also" , username);
    } )

    socket.current.on("chatmessage",(newMessage)=>{
          setMessages((prev) => [...prev, newMessage]);

    })
  } ,[])

  // Auto-scroll to the bottom when a new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle Join Room
  const handleJoin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      setIsJoined(true);
      socket.current.emit("joinroom", { username });
    }
  };

  // Handle Send Message
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const newMessage = {
      id: Date.now(),
      sender: username,
      text: typedMessage,
      timestamp: time,
      isSystem: false
    };

    setMessages((prev) => [...prev, newMessage]);
    socket.current.emit("chatmessage",newMessage)
    console.log("WebSocket Ready - Sending:", newMessage);
    setTypedMessage('');
  };

  // --- SCREEN 1: LOGIN/JOIN SCREEN ---
  if (!isJoined) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl border-t-8 border-[#2563eb]">
          <div className="flex flex-col items-center mb-6">
            <div className="bg-[#2563eb] p-3 rounded-full text-white mb-2 shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">InovaHub Chat Room</h2>
            <p className="text-slate-500 text-sm">Enter your nickname to connect with peers</p>
          </div>
          
          <form onSubmit={handleJoin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                
                placeholder="e.g. Divyansh"
                className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-900 focus:border-[#2563eb] focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#2563eb] px-4 py-2.5 font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.99]"
            >
              Join Community
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- SCREEN 2: INOVAHUB THEMED CHAT INTERFACE ---
  return (
    <div className="flex h-screen flex-col bg-slate-50">
      {/* Top Header Bar */}
      <header className="flex items-center justify-between bg-white border-b border-slate-100 px-6 py-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-xl font-bold shadow-inner">
            🚀
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-base sm:text-lg tracking-wide">InovaHub Global Hub</h1>
            <p className="text-xs text-slate-500">Connected as: <span className="font-semibold text-[#2563eb]">{username}</span></p>
          </div>
        </div>
      </header>

      {/* Chat Messages Body */}
      <main className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-slate-50">
        {messages.map((msg) => {
          if (msg.isSystem) {
            return (
              <div key={msg.id} className="flex justify-center my-2">
                <span className="rounded-full bg-blue-50 border border-blue-100 px-4 py-1 text-xs font-medium text-blue-700 shadow-sm">
                  {msg.text}
                </span>
              </div>
            );
          }

          const isMe = msg.sender === username;
          
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2 shadow-sm relative group ${
                  isMe 
                    ? 'bg-[#2563eb] text-white rounded-tr-none' 
                    : 'bg-white text-slate-900 border border-slate-100 rounded-tl-none'
                }`}
              >
                {/* Sender Name */}
                {!isMe && (
                  <p className="text-xs font-bold text-blue-600 mb-0.5 block">
                    {msg.sender}
                  </p>
                )}
                
                {/* Message text */}
                <p className="text-sm break-words whitespace-pre-wrap pr-12 leading-relaxed">{msg.text}</p>
                
                {/* Timestamp & Status Icon */}
                <span className={`absolute bottom-1 right-2 flex items-center space-x-0.5 text-[9px] selection:bg-transparent ${
                  isMe ? 'text-blue-200' : 'text-slate-400'
                }`}>
                  <span>{msg.timestamp}</span>
                  {isMe && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 text-white inline opacity-80">
                      <path fillRule="evenodd" d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
                    </svg>
                  )}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </main>

      {/* Bottom Message Input Box */}
      <footer className="bg-white px-6 py-4 border-t border-slate-100">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
          <input
            type="text"
            value={typedMessage}
            onChange={(e) => setTypedMessage(e.target.value)}
            placeholder="Share an insight or ask a question..."
            className="flex-1 rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#2563eb] focus:bg-white focus:ring-1 focus:ring-[#2563eb] transition-all placeholder-slate-400"
          />
          <button
            type="submit"
            disabled={!typedMessage.trim()}
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all text-white shadow-sm ${
              typedMessage.trim() 
                ? 'bg-[#2563eb] hover:bg-blue-700 active:scale-95' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-0.5">
              <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
            </svg>
          </button>
        </form>
      </footer>
    </div>
  );
}