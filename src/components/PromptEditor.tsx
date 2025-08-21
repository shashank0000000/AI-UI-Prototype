import React, { useState, useEffect } from "react";

export interface PromptEditorProps {
  onSend: (prompt: string) => void;
}

interface Template {
  id: string;
  name: string;
  content: string;
}

export const PromptEditor: React.FC<PromptEditorProps> = ({ onSend }) => {
  const [prompt, setPrompt] = useState("");
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");

  useEffect(() => {
    // Fetch mock templates
    fetch("/api/templates")
      .then((res) => res.json())
      .then((data) => {
        setTemplates(data);
        if (data.length > 0) setSelectedTemplate(data[0].id);
      });
  }, []);

  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const templateId = e.target.value;
    setSelectedTemplate(templateId);
    const template = templates.find((t) => t.id === templateId);
    if (template) setPrompt(template.content);
  };

  const handleSend = () => {
    if (!prompt.trim()) return;
    onSend(prompt);
    setPrompt("");
  };

  return (
    <div className="space-y-2">
      <h2 className="font-semibold">Prompt Editor</h2>

      {/* Template selector */}
      <select
        value={selectedTemplate}
        onChange={handleTemplateChange}
        className="w-full rounded-md border p-2 bg-white dark:bg-gray-800 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1"
        aria-label="Select prompt template"
      >
        {templates.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>

      {/* Prompt input */}
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1"
        placeholder="Type your prompt..."
        aria-label="Prompt input"
        rows={4}
      />

      {/* Send button */}
      <button
        onClick={handleSend}
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1"
        aria-label="Send prompt"
      >
        Send
      </button>
    </div>
  );
};
