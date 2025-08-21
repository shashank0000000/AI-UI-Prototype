import React from "react";
import { motion } from "framer-motion";

export interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ role, content }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`p-3 rounded-lg max-w-[70%] flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
        role === "user"
          ? "bg-blue-500 text-white self-end ml-auto"
          : "bg-gray-300 text-black self-start mr-auto"
      }`}
      tabIndex={0} // Make div focusable
      aria-label={`${role} message: ${content}`}
    >
      <span>{content}</span>
      <button
        onClick={handleCopy}
        className="text-sm text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-400 rounded"
        aria-label="Copy message"
      >
        Copy
      </button>
    </motion.div>
  );
};
