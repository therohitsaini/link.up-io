import React from "react";

interface ChatToastProps {
    name: string;
    message: string;
    avatar: string;
}

export const ChatToast: React.FC<ChatToastProps> = ({ name, message, avatar }) => {
    return (
        <div className="flex items-center gap-3 p-2 bg-white rounded-xl shadow-md border border-gray-200">
            <img
                src={avatar}
                alt={name}
                className="w-10 h-10 rounded-full border border-gray-300 object-cover"
            />
            <div className="flex flex-col">
                <span className="font-semibold text-sm text-gray-900">{name}</span>
                <span className="text-sm text-gray-700">{message}</span>
            </div>
        </div>
    );
};
