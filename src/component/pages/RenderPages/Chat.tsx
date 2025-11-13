
import {
    Box,
    Typography,
    Avatar,
    List,
    ListItemAvatar,
    ListItemText,
    TextField,
    IconButton,
    InputAdornment,
    ListItemButton,
} from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ViewSidebarOutlinedIcon from "@mui/icons-material/ViewSidebarOutlined";
import AddCommentOutlinedIcon from "@mui/icons-material/AddCommentOutlined";
import { styled, useTheme } from "@mui/material/styles";
import { useChatMessages } from "../../FirebaseUtils/UseChatMessages";
// import { sendMessage } from "../../FirebaseUtils/SendMessage";
import { auth } from "../../../FirebaseConfig";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Fragment, useEffect, useRef, useState } from "react";
import { socket } from "../../socket-io/soketConfing";
import { motion } from "framer-motion";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";
import EmojiPicker, { type EmojiClickData } from "emoji-picker-react";
// import ReactionBar from "../../HelperFunction/ChatHelperFunctions";
import { toast, ToastContainer } from "react-toastify";
import { ChatToast } from "../../Alterts/TostAlert";
// import type { FriendUser } from "../../HelperFunction/ChatHelperFunctions";
const Root = styled(Box)({
    display: "flex",
    height: "100vh",
    backgroundColor: "#fff",
    color: "#000",
    overflow: "hidden",
});

const Sidebar = styled(Box)(() => ({
    width: 300,
    borderRight: "1px solid #eee",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#fafafa",
}));

const ChatHeader = styled(Box)(({ theme }) => ({
    padding: theme.spacing(2),
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
}));

const ChatListContainer = styled(Box)(({ theme }) => ({
    flexGrow: 1,
    overflowY: "auto",
    padding: theme.spacing(1),
}));

const ChatArea = styled(Box)(({ theme }) => ({
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    padding: theme.spacing(2),
}));



const InputContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    paddingTop: theme.spacing(1),
    borderTop: "1px solid #eee",
}));

interface Message {
    sender: string;
    time: string;
    text: string;
    isUser: boolean;
}

interface Chat {
    _id : string,
    // name?: string;
    avatar: string;
    time: string;
    lastMsg: string;
    messages: Message[];
}

const Chat: React.FC = () => {

    const theme = useTheme();

    interface User {
        id: string;
        name: string;
        email: string;
        userName: string;
        isOnline: boolean;
        lastseen: string;
    }
    // interface UserMessage {
    //     _id?: object;
    //     senderId: string;
    //     receiverId: string;
    //     text: string;
    //     timestamp: string;
    // }
    interface ChatMessage {
        _id: string;
        senderId: {
            _id: string;
            userName: string;
        };
        receiverId: {
            _id: string;
            userName: string;
        };
        text: string;
        timestamp: string;
    }

    // // Define your message structure
    // interface ChatMessage {
    //     _id: string;
    //     senderId: {
    //         _id: string;
    //         userName: string;
    //         email: string;
    //     };
    //     receiverId: {
    //         _id: string;
    //         userName: string;
    //         email: string;
    //     };
    //     text: string;
    //     timestamp: string;
    //     __v?: number;
    // }

    // // Define full API response
    // interface ChatResponse {
    //     success: boolean;
    //     messages: ChatMessage[];
    // }



    const [activeChat, setActiveChat] = useState<Chat | null>(null);
    const [connectedUsers, setConnectedUsers] = useState<User[]>([]);
    const [userId, setUserId] = useState<string>()
    // const [text, setText] = useState("");
    const [messageIo, setMessageIo] = useState("");
    const [senderMessage, setSenderMessage] = useState<ChatMessage[]>([]);
    const [refresh, setRefresh] = useState<boolean>(false);
    const [showPicker, setShowPicker] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const receiver = "razdev.404@gmail.com"
    const messages = useChatMessages(receiver);
    console.log(messages)
    const navigate = useNavigate();
    // const handleSend = () => {
    //     if (receiver && text.trim()) {
    //         sendMessage(receiver, text);
    //         setText("");
    //     }
    // };



    const logoutUser = async () => {
        try {
            await signOut(auth);
            if (auth.currentUser === null) navigate("/")
            // console.log("User logged out successfully");
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    useEffect(() => {
        const id = localStorage.getItem("_user_Identy_v3")
        setUserId(id || "")
    }, [userId])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [senderMessage]);
    const getConnectedUser = async () => {
        try {
            const url = `${import.meta.env.VITE_BACK_END_URL}/api/get-users`;
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",

                }
            });

            if (response.ok) {
                const users: User[] = await response.json();
                setConnectedUsers(users || []);
                // console.log("Connected users:___________", filteredUsers);
            } else {
                console.error("Failed to fetch connected users:",);
                return [];
            }
        } catch (error) {
            console.error("Error fetching connected users:", error);
            return [];
        }
    }

    useEffect(() => {
        getConnectedUser();
    }, [])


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
            setRefresh((prev) => !prev);
            console.log("📩 New messageIo:________", msg);
            if (userId === msg.receiverId) {
                toast(<ChatToast
                    name={msg?.senderId || ""}
                    message={msg.text}
                    avatar={msg?.avatarUrl || "https://i.pravatar.cc/40"} // default avatar
                />, {
                    position: "bottom-right",
                    autoClose: 4000,
                    closeOnClick: true,
                    draggable: true,
                    pauseOnHover: true,
                    icon: false, // hide default icon
                    style: {
                        backgroundColor: "#fff",
                        borderRadius: "12px",
                        padding: "10px 14px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    },
                });
            }

        });

        return () => {
            socket.disconnect();
        };
    }, [userId]);

    const sendMessageHandler = () => {
        if (messageIo.trim() === "") return;
        const messageData = {
            senderId: userId,
            receiverId: activeChat && activeChat._id,
            text: messageIo,
            timestamp: new Date().toISOString()
        };
        socket.emit("sendMessage", messageData);
        setMessageIo("");
        setRefresh((prev) => !prev);
    };

    // interface UserMessage {
    //     // _id?: string;
    //     senderId: string;
    //     receiverId: string;
    //     text: string;
    //     timestamp: string;
    // }
    // interface Chat {
    //     _id: string;
    //     userName: string;
    //     lastSeen: string;
    //     isOnline: boolean;
    // }


    /**
   * user chnage / acctive function 
   */
    const isChatHanlder = (chat: Chat): void => {
        console.log("CHAT____COME_FOR_INTERFCE", chat)
        setActiveChat(chat)
        setRefresh((prev) => !prev);
    }

    const getMessageByUsersId = async (): Promise<void> => {
        try {
            const url = `${import.meta.env.VITE_BACK_END_URL}/api-chat/find-user-chat/${userId}/${activeChat?._id}`;

            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.ok) {
                const responseData = await response.json() as { messages: ChatMessage[] };
                // console.log("____data", data)
                setSenderMessage(responseData.messages)
            }



        } catch (error) {
            console.error("❌ Error fetching messages:", error);
        }
    };
    useEffect(() => {
        getMessageByUsersId()
    }, [refresh, activeChat])
    // console.log("COME_FROM_DB", senderMessage)
    const handleEmojiClick = (emojiData: EmojiClickData) => {
        setMessageIo((prev) => prev + emojiData.emoji); // optional: add emoji to input
    };

    // const isArray = Array.isArray(connectedUsers) && connectedUsers.length > 0 ? connectedUsers : []
    // console.log("____isArray___", connectedUsers)

    return (
        <Fragment>
            <ToastContainer
                position="bottom-right"
                newestOnTop
                pauseOnHover
                draggable
                theme="light"
            />

            <Root
                sx={{
                    height: "85vh",
                    background: "#F1F5F9"

                }}
            >
                <Sidebar sx={{ background: "#F1F5F9" }}>
                    <ChatHeader>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Chat
                        </Typography>
                        <Box>
                            <IconButton size="small">
                                <ViewSidebarOutlinedIcon />
                            </IconButton>
                            <IconButton size="small">
                                <AddCommentOutlinedIcon />
                            </IconButton>
                        </Box>
                    </ChatHeader>

                    <Typography
                        variant="subtitle2"
                        sx={{ px: 2, pb: 1, color: "text.secondary", fontWeight: 600 }}
                        onClick={logoutUser}
                    >
                        Recent
                    </Typography>

                    <ChatListContainer>
                        <List>

                            {

                                connectedUsers && connectedUsers.map((chat, idx) => {
                                    // const breckTime = chat?.lastSeen ? chat.lastSeen.split("T").pop() : "N/A";
                                    // const result = breckTime.split(":").slice(0, 2).join(":");
                                    const formattedTime = chat?.lastseen
                                        ? new Date(chat?.lastseen).toLocaleTimeString([], {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })
                                        : "N/A";

                                    const isActive = activeChat?._id === chat.id;

                                    console.log("isActive", chat)
                                    return (
                                        <ListItemButton
                                            key={idx}
                                            onClick={() => isChatHanlder(chat )}
                            sx={{
                                borderRadius: 2,
                                mb: 0.5,
                                backgroundColor: isActive ? "#b2ebf2" : "transparent", // ✅ Highlight active user
                                "&:hover": {
                                    backgroundColor: isActive ? "#b2ebf2" : "#f5f5f5", // hover color for active/non-active
                                },
                                transition: "background-color 0.2s ease",
                                // border: "2px solid red"
                            }}
                                        >
                            <ListItemAvatar
                                sx={{

                                    display: "flex",
                                    justifyContent: "center"
                                }}
                            >
                                <Box sx={{ position: "relative", display: "inline-block" }}>
                                    {/* Avatar */}
                                    <Avatar sx={{ backgroundColor: theme.palette.primary.main }}></Avatar>

                                    {/* Status Dot */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            bottom: -1,
                                            right: 1,
                                            width: 10,
                                            height: 10,
                                            borderRadius: "50%",
                                            backgroundColor: chat.isOnline ? "#4CAF50" : "#9E9E9E",
                                            border: "2px solid white",
                                        }}
                                    />
                                </Box>
                            </ListItemAvatar>
                            <ListItemText
                                primary={
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: "13px", fontFamily: "sans-serif", color: "black" }}>
                                        {chat.userName}
                                    </Typography>
                                }
                                secondary={
                                    <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 180, fontSize: "12px", fontFamily: "sans-serif" }}>
                                        {"No messages yet."}
                                    </Typography>
                                }
                            />
                            <Typography variant="caption" color="text.secondary">
                                {formattedTime}
                            </Typography>
                        </ListItemButton >
                        )
                                })}
                    </List>
                </ChatListContainer>
            </Sidebar>

            {/* ---------- Chat Area ---------- */}
            <ChatArea>
                {activeChat ? (
                    <>
                        <Box component="div"
                            sx={{
                                // border: "2px solid blue",

                                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                                display: "flex",
                                alignItems: "center",
                                mb: 2,
                                padding: 1,
                                borderRadius: 2,
                                gap: 0.5,
                            }}
                        >
                            <ListItemAvatar
                                sx={{

                                    display: "flex",
                                    justifyContent: "center"
                                }}
                            >
                                <Box sx={{ position: "relative", display: "inline-block" }}>
                                    {/* Avatar */}
                                    <Avatar sx={{ backgroundColor: theme.palette.primary.main }}></Avatar>

                                    {/* Status Dot */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            bottom: -1,
                                            right: 1,
                                            width: 10,
                                            height: 10,
                                            borderRadius: "50%",
                                            backgroundColor: activeChat.isOnline ? "#4CAF50" : "#9E9E9E",
                                            border: "2px solid white",
                                        }}
                                    />
                                </Box>
                            </ListItemAvatar>
                            <Typography variant="h6" sx={{ fontWeight: 600, }}>
                                {activeChat.userName || ""}
                            </Typography>
                        </Box>
                        <Box sx={{ flexGrow: 1, overflowY: "auto", }}>
                            {/* Messages */}

                            <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
                                {
                                    senderMessage &&
                                    senderMessage.map((msg) => {

                                        const isSender = msg.senderId?._id === userId;

                                        const formattedTime = msg?.timestamp
                                            ? new Date(msg.timestamp).toLocaleTimeString([], {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })
                                            : "N/A";
                                        // console.log('______MSG_____', formattedTime
                                        // )
                                        return (
                                            <motion.div
                                                key={msg?._id}
                                                initial={{ opacity: 0, y: 10 }} // start faded & slightly down
                                                animate={{ opacity: 1, y: 0 }} // slide up smoothly
                                                transition={{ duration: 0.3, ease: "easeOut" }} // smooth transition
                                                className={`flex ${isSender ? "justify-end" : "justify-start"}`}
                                            >
                                                <div
                                                    className={`px-1 py-1 max-w-xs text-sm rounded-xl   ${isSender
                                                        ? "bg-[#320444] text-[#f9f9f9]  "
                                                        : "bg-[#1E293B] text-gray-100 "
                                                        }`}
                                                >
                                                    <p className="px-2">{msg.text}</p> <p className="text-[10px] ml-7   flex justify-end pr-2">{formattedTime}</p>
                                                    {/* <ReactionBar /> */}
                                                </div >
                                            </motion.div>
                                        );
                                    })}
                                <div ref={messagesEndRef} />
                            </div>


                            {/* Input box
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
                            </div> */}
                        </Box>
                        <InputContainer>
                            <TextField
                                fullWidth
                                placeholder="Type a message"
                                variant="outlined"
                                size="small"
                                value={messageIo}
                                sx={{
                                    // border:"2px solid red"
                                }}
                                onChange={(e) => setMessageIo(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && sendMessageHandler()}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton color="primary">
                                                <IconButton
                                                    onClick={() => setShowPicker((prev) => !prev)}>
                                                    <InsertEmoticonIcon />
                                                </IconButton>

                                                <SendRoundedIcon onClick={sendMessageHandler} />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}

                            />
                            {showPicker && (
                                <Box sx={{ position: "absolute", bottom: "90px", right: 40, zIndex: 10 }}>
                                    <EmojiPicker onEmojiClick={handleEmojiClick} />
                                </Box>
                            )}
                        </InputContainer>
                    </>
                ) : (
                    <Box
                        sx={{
                            flexGrow: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "text.secondary",
                        }}
                    >
                        <Typography>Select a chat to start messaging 💬</Typography>
                    </Box>
                )}
            </ChatArea>
        </Root >
        </Fragment >
    );
};

export default Chat;
