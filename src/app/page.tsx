"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";

export default function Chat() {
  const { messages, append, isLoading } = useChat({
    api: "/api/chat",
  });

  console.log("Current Messages:", messages);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setInput("");

    await append({
      role: "user",
      content: userMessage,
    });
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto p-4 bg-white">
      <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">
        Chat with Saumay&apos; AI
      </h1>

      <div className="flex-1 overflow-y-auto mb-4 space-y-4 p-4 border rounded-lg bg-gray-50 h-[500px]">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200 shadow-sm text-gray-800"
              }`}
            >
              {/* Note: Ensure your SDK version supports 'toolInvocations'. 
                  Older versions use 'parts' or 'tool_calls'. */}
              {m.toolInvocations?.map((tool) => (
                <div
                  key={tool.toolCallId}
                  className="mb-2 p-2 bg-gray-100 rounded text-xs"
                >
                  Thinking: {tool.toolName}
                </div>
              ))}
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && <div className="text-sm text-gray-500">Thinking...</div>}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="flex gap-2">
        <input
          className="flex-1 p-3 border border-gray-300 rounded-lg text-black"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="px-6 py-2 bg-black text-white rounded-lg disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
