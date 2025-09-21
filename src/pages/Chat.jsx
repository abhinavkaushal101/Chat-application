import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";

function Chat() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex h-screen">
      <Sidebar menuOpen={menuOpen} />
      <ChatWindow setMenuOpen={setMenuOpen} />
    </div>
  );
}

export default Chat;
