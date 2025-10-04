import React, { useState } from "react";
import { IoSendOutline } from "react-icons/io5";
import axios from "axios";
import { BASE_URL } from "../utils";
import { apiEndPoints } from "../constant/apiEndPoints";

const ChatBot = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello 👋, how can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatAi = async (text) => {
    try {
      const api = `${BASE_URL}${apiEndPoints.chatApi}`;
      const response = await axios.post(api, { content: text });
      console.log("response" , response.data.data)

      // Assuming your API returns something like { reply: "text" }
      const reply = response?.data?.data || "I'm not sure, please try again.";
      console.log("reply" , reply)
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error: Could not reach AI service." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    await chatAi(input);
  };

  return (
    <section className="px-6 md:px-12 lg:px-20 py-10">
      <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 w-full flex flex-col gap-4">
        <h1 className="text-green-700 text-2xl font-bold">AI Chatbot</h1>

        {/* Chat Window */}
        <div className="flex-1 min-h-[300px] bg-gray-50 border rounded-lg p-3 overflow-y-auto">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`text-sm mb-2 ${
                msg.sender === "bot"
                  ? "text-left text-gray-700"
                  : "text-right text-green-700"
              }`}
            >
              <span className="font-semibold">
                {msg.sender === "bot" ? "Bot: " : "You: "}
              </span>
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="text-left text-gray-500 text-sm animate-pulse">
              Bot is typing...
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="flex items-center gap-3">
          <textarea
            placeholder="Type your message..."
            rows="1"
            value={input}
            className="flex-1 resize-none border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={handleSend}
            className="bg-green-700 text-white p-3 rounded-lg hover:bg-green-800 transition cursor-pointer disabled:opacity-50"
            disabled={loading}
            aria-label="Send message"
          >
            <IoSendOutline size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ChatBot;
