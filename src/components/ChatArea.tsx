import React, { useRef } from "react";
import { ChatBubble } from "./ChatBubble";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatAreaProps {
  messages: Message[];
}

export const ChatArea: React.FC<ChatAreaProps> = ({ messages }) => {
  const chatRef = useRef<HTMLDivElement>(null);

  const handleCopy = () => {
    const text = messages.map((m) => `${m.role}: ${m.content}`).join("\n");
    navigator.clipboard.writeText(text);
    alert("Chat copied to clipboard!");
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(messages, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chat.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full border rounded-md p-4 bg-gray-50 dark:bg-gray-900">
      <div
        ref={chatRef}
        className="flex-1 overflow-y-auto space-y-3 mb-4"
        aria-label="Chat messages"
      >
        {messages.map((m, i) => (
          <ChatBubble key={i} role={m.role} content={m.content} />
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        <button
          onClick={handleCopy}
          className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600"
        >
          Copy
        </button>
        <button
          onClick={handleDownload}
          className="px-3 py-1 rounded-md bg-green-500 text-white hover:bg-green-600"
        >
          Download JSON
        </button>
      </div>
    </div>
  );
};
