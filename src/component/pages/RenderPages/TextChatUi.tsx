import React, { useState } from "react";

interface Message {
    _id: number;
    text: string;
    replyTo?: Message | null;
}

const TextChatUI: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        { _id: 1, text: "Hello bro 👋" },
        { _id: 2, text: "Kya haal hai?" },
    ]);
    const [message, setMessage] = useState<string>("");
    const [replyMessage, setReplyMessage] = useState<Message | null>(null);

    const handleReply = (msg: Message) => {
        setReplyMessage(msg);
    };

    const handleSend = () => {
        if (!message.trim()) return;
        const newMsg: Message = {
            _id: Date.now(),
            text: message,
            replyTo: replyMessage,
        };
        setMessages((prev) => [...prev, newMsg]);
        setMessage("");
        setReplyMessage(null);
    };

    return (
        <div className="flex flex-col h-screen bg-slate-900 text-white">
            {/* Messages list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg) => (
                    <div key={msg._id} className="flex justify-start">
                        <div
                            className="max-w-xs p-3 rounded-2xl bg-slate-700 cursor-pointer"
                            onClick={() => handleReply(msg)}
                        >
                            {msg.replyTo && (
                                <div className="text-xs text-gray-300 bg-slate-800 p-2 rounded mb-1">
                                    <strong>Reply:</strong> {msg.replyTo.text}
                                </div>
                            )}
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>

            {/* Reply Preview */}
            {replyMessage && (
                <div className="bg-gray-800 p-2 border-l-4 border-blue-500 flex justify-between items-center">
                    <div className="text-sm">
                        <strong>Replying to:</strong> {replyMessage.text.slice(0, 40)}...
                    </div>
                    <button
                        className="text-red-400 font-bold"
                        onClick={() => setReplyMessage(null)}
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Input box */}
            <div className="flex items-center gap-2 p-3 bg-slate-800">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-slate-700 text-white px-3 py-2 rounded-full outline-none"
                />
                <button
                    onClick={handleSend}
                    className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-full"
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default TextChatUI;
