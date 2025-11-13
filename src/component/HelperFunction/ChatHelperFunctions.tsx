export interface UserInfo {
    _id: string;
    userName: string;
    email: string;
    isOnline: boolean;
    lastSeen: string;
    createdAt: string;
    // optional, not really used in frontend
    lastMsg?: string; // optional field for chat preview
}
export interface FriendUser {
    _id?: string;
    userName: string;
    email: string;
    isOnline: boolean;
    lastSeen?: string;
    createdAt?: string;
}
