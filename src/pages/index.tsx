import { useState } from "react";
import Head from "next/head";
import { ModelSelector } from "@/components/ModelSelector";
import { PromptEditor } from "@/components/PromptEditor";
import { ParametersPanel } from "@/components/ParametersPanel";
import { ChatBubble } from "@/components/ChatBubble";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([{ role: "assistant", content: "Hello! I'm your AI assistant. Ask me something." }]);

  const [loading, setLoading] = useState(false);

  const handleSend = (prompt: string) => {
    if (!prompt.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: prompt }]);

    setLoading(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `This is a mock response to: "${prompt}"` },
      ]);
      setLoading(false);
    }, 1000);
  };

  const handleDownloadJSON = () => {
    const blob = new Blob([JSON.stringify(messages, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chat.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Head>
        <title>AI UI Prototype</title>
      </Head>
      <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        {/* Header */}
        <header className="flex items-center justify-between p-4 shadow-md bg-white dark:bg-gray-800">
          <h1 className="text-xl font-bold">AI UI Prototype</h1>
          <ThemeToggle />
        </header>

        {/* Main content */}
        <main className="flex flex-1 flex-col md:flex-row">
          {/* Sidebar */}
          <aside className="w-full md:w-1/4 p-4 border-r dark:border-gray-700 space-y-4">
            <ModelSelector />
            <ParametersPanel />
            <button
              onClick={handleDownloadJSON}
              className="w-full p-2 bg-green-500 text-white rounded-md hover:bg-green-600"
            >
              Download Chat JSON
            </button>
          </aside>

          {/* Chat Section */}
          <section className="flex-1 p-4 flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {messages.map((msg, i) => (
                <ChatBubble key={i} role={msg.role} content={msg.content} />
              ))}
              {loading && <ChatBubble role="assistant" content="Thinking..." />}
            </div>
            <PromptEditor onSend={handleSend} />
          </section>
        </main>
      </div>
    </>
  );
}
