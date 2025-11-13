import { useEffect, useState } from "react";
import { socket } from "../../socket-io/soketConfing";


function IoChatRoom() {
    const [messageIo, setMessageIo] = useState("");
    // const [messages, setMessages] = useState<string[]>([]);
    const [userId, setUserId] = useState<string | null>(null);


    useEffect(() => {
        const id = localStorage.getItem("_user_Identy_v3");
        setUserId(id);
    }, [userId])


    useEffect(() => {
        if (!userId) return;

        socket.on("connect", () => {
            console.log("✅ Connected:", socket.id);
            socket.emit("userConnected", userId);
        });

        socket.on("activeUsers", (list) => {
            console.log("🟢 Active users:", list);
        });

        socket.on("receiveMessage", (msg) => {
            console.log("📩 New messageIo:________", msg);
        });

        return () => {
            socket.disconnect();
        };
    }, [userId]);



    const sendMessage = () => {
        if (messageIo.trim() === "") return;
        const messageData = {
            senderId: "6910d5aad0422732a5041686",   // your logged-in user ID
            receiverId: "6910e07c3af22286d661ec90", // the person you’re chatting with
            text: messageIo,
            timestamp: new Date().toISOString()
        };
        socket.emit("sendMessage", messageData); // 👈 Same event name as backend
        setMessageIo("");
    };
    

    return (
        <div>
            <h2>Chat Room</h2>
            {/* <div>
                {messages.map((msg, i) => (
                    <p className="bg-red-200" key={i}>{msg}</p>
                ))}
            </div> */}
            <input
                type="text"
                value={messageIo}
                onChange={(e) => setMessageIo(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
}

export default IoChatRoom;
