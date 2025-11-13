import { useState } from "react";
import { useChatMessages } from "./FirebaseUtils/UseChatMessages";
import { auth } from "../FirebaseConfig";
import { sendMessage } from "./FirebaseUtils/SendMessage";

export default function ChatRoom() {
    const [receiver, setReceiver] = useState("");
    const [text, setText] = useState("");
    const messages = useChatMessages(receiver);

    const handleSend = () => {
        if (receiver && text.trim()) {
            sendMessage(receiver, text);
            setText("");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 text-white p-4">
            <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-lg flex flex-col overflow-hidden">

                {/* Header */}
                <div className="p-4 border-b border-slate-600 text-center">
                    <h2 className="text-lg font-semibold">💬 LinkUp Chat</h2>
                    <input
                        type="email"
                        placeholder="Enter receiver email"
                        value={receiver}
                        onChange={(e) => setReceiver(e.target.value)}
                        className="w-full mt-2 px-3 py-2 bg-slate-700 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex ${msg.sender === auth.currentUser?.email
                                ? "justify-end"
                                : "justify-start"
                                }`}
                        >
                            <div
                                className={`px-4 py-2 max-w-xs text-sm rounded-2xl ${msg.sender === auth.currentUser?.email
                                    ? "bg-blue-500 text-white rounded-br-none"
                                    : "bg-slate-600 text-gray-100 rounded-bl-none"
                                    }`}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input box */}
                <div className="p-3 border-t border-slate-600 flex items-center gap-2 bg-slate-800">
                    <input
                        placeholder="Type your message..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="flex-1 px-3 py-2 bg-slate-700 rounded-lg outline-none text-sm focus:ring-2 focus:ring-blue-400"
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    />
                    <button
                        onClick={handleSend}
                        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg transition-all"
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
