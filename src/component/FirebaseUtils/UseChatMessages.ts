import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { auth, rtdb } from "../../FirebaseConfig";

const sanitizeEmail = (email: string) => email.replace(/[.#$[\]]/g, "_");

export const useChatMessages = (receiverEmail: string) => {
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const sender = auth.currentUser?.email;
    if (!sender || !receiverEmail) return;

    const safeSender = sanitizeEmail(sender);
    const safeReceiver = sanitizeEmail(receiverEmail);

    const chatRoomId =
      safeSender < safeReceiver
        ? `${safeSender}_${safeReceiver}`
        : `${safeReceiver}_${safeSender}`;

    const messagesRef = ref(rtdb, `chats/${chatRoomId}`);
    console.log("Listening to chat:", chatRoomId);

    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([id, msg]: any) => ({
          id,
          ...msg,
        }));
        setMessages(list);
      } else {
        setMessages([]);
      }
    });

    return () => unsubscribe();
  }, [receiverEmail]);

  return messages;
};
