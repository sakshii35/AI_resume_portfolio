import { useState } from "react";
import { Bot, Send, Sparkles, User, LoaderCircle } from "lucide-react";
import { sendChatMessage } from "../services/api";

function Chat({ candidateId }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI Resume Assistant. Ask me anything about the candidate's skills, experience, education, or projects.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const suggestedQuestions = [
    "What are the candidate's technical skills?",
    "Explain the candidate's projects.",
    "What is the candidate's internship experience?",
  ];

  const handleSendMessage = async (question = message) => {
    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    if (!candidateId) {
      setError("Please upload a resume from the Dashboard first.");
      return;
    }

    setError("");
    setMessage("");

    setMessages((prev) => [...prev, { role: "user", content: userQuestion }]);

    setLoading(true);

    try {
      const result = await sendChatMessage(candidateId, userQuestion);

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: result.answer },
      ]);
    } catch (error) {
      setError(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-2xl border border-gray-100 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 border-b">
        <div className="bg-green-100 p-3 rounded-xl">
          <Bot size={24} className="text-green-700" />
        </div>

        <div>
          <h2 className="font-semibold text-gray-800 text-lg">
            AI Resume Assistant
          </h2>
          <p className="text-sm text-green-600">● Online · Ready to help</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="text-center py-3">
          <div className="inline-flex bg-green-100 p-4 rounded-full mb-3">
            <Sparkles size={30} className="text-green-700" />
          </div>

          <h2 className="text-xl font-semibold text-gray-800">
            How can I help you today?
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Ask questions about the uploaded candidate's resume.
          </p>
        </div>

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.role === "assistant" && (
              <div className="bg-green-100 p-2 rounded-full">
                <Bot size={20} className="text-green-700" />
              </div>
            )}

            <div
              className={`max-w-[80%] p-4 rounded-2xl ${
                msg.role === "user"
                  ? "bg-green-100 text-gray-800 rounded-tr-sm"
                  : "bg-gray-100 text-gray-700 rounded-tl-sm"
              }`}
            >
              {msg.content}
            </div>

            {msg.role === "user" && (
              <div className="bg-gray-100 p-2 rounded-full">
                <User size={20} className="text-gray-600" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-gray-500">
            <Bot size={22} className="text-green-700" />
            <LoaderCircle size={18} className="animate-spin" />
            AI is thinking...
          </div>
        )}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
            {error}
          </p>
        )}

        {!candidateId && (
          <p className="text-sm text-orange-600 bg-orange-50 p-3 rounded-lg">
            Upload a resume from Dashboard to start chatting.
          </p>
        )}

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="pt-3">
            <p className="text-xs font-semibold text-gray-500 mb-3">
              SUGGESTED QUESTIONS
            </p>

            <div className="flex flex-col gap-2">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(question)}
                  disabled={loading || !candidateId}
                  className="text-left text-sm text-gray-600 border border-gray-200 rounded-xl p-3 hover:bg-green-50 hover:border-green-300 transition disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Message Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-5 border-t border-gray-100"
      >
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask anything about the candidate..."
            disabled={loading}
            className="flex-1 px-5 py-3 border border-gray-200 rounded-xl outline-none focus:border-green-500"
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
            className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center mt-3">
          AI responses are based on the uploaded candidate profile.
        </p>
      </form>
    </div>
  );
}

export default Chat;
