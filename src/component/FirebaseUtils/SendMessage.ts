// src/utils/SendMessage.ts
import { ref, push, serverTimestamp } from "firebase/database";
import { auth, rtdb } from "../../FirebaseConfig";

const sanitizeEmail = (email: string) => email.replace(/[.#$[\]]/g, "_");

export const sendMessage = async (receiverEmail: string, text: string) => {
    const sender = auth.currentUser?.email;
    if (!sender) {
        alert("Please login first!");
        return;
    }

    if (!receiverEmail || !text.trim()) {
        alert("Please enter receiver email and message!");
        return;
    }

    const safeSender = sanitizeEmail(sender);
    const safeReceiver = sanitizeEmail(receiverEmail);

    // Ensure consistent room ID (same for both users)
    const chatRoomId =
        safeSender < safeReceiver
            ? `${safeSender}_${safeReceiver}`
            : `${safeReceiver}_${safeSender}`;

    console.log("Sending message to:", receiverEmail);
    console.log("Sender:", sender);
    console.log("Message:", text);

    try {
        await push(ref(rtdb, `chats/${chatRoomId}`), {
            text: text.trim(),
            sender,
            receiver: receiverEmail,
            createdAt: serverTimestamp(),
        });
        console.log("Message sent successfully ✅");
    } catch (error) {
        console.error("Error sending message:", error);
        alert("Failed to send message");
    }
};
