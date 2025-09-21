import { useState } from "react";
import { Send, Smile, Menu } from "lucide-react";
import { ArrowLeft } from 'lucide-react';

export default function ChatWindow({ setMenuOpen }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey!", sender: "other" },
    { id: 2, text: "Hello 😃", sender: "me" },
     { id: 3, text: "where are you from!", sender: "other" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), text: input, sender: "me" }]);
    setInput("");
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-gray-200 border bg-white">
        <div className="flex items-center gap-3">
          <button className="md:hidden" onClick={() => setMenuOpen(true)}>
            <ArrowLeft />
          </button>
          <div className="h-10 w-10 bg-gray-300 overflow-hidden rounded-full">
            <img className="w-full h-full object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoFRQjM-wM_nXMA03AGDXgJK3VeX7vtD3ctA&s" alt="" />
          </div>
          <span className="font-semibold">John Doe</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-200" style={{backgroundImage:"url(https://w0.peakpx.com/wallpaper/744/548/HD-wallpaper-whatsapp-ma-doodle-pattern-thumbnail.jpg)"}}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.sender === "me" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-2xl max-w-xs ${
                msg.sender === "me"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-900"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 flex items-center gap-2 bg-white">
        <button className="p-2 text-gray-500">
          <Smile />
        </button>
        <input
          type="text"
          className="flex-1 border rounded-xl px-4 py-2 focus:outline-none"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="p-2 bg-blue-500 text-white rounded-xl"
        >
          <Send />
        </button>
      </div>
    </div>
  );
}
