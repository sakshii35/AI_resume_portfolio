import { useEffect, useState } from "react";
import { Bot, User, History, LoaderCircle } from "lucide-react";

function ChatHistory({ candidateId }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!candidateId) return;

    const fetchHistory = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `http://127.0.0.1:8000/conversation/${candidateId}`,
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Unable to load chat history");
        }

        setMessages(data.messages || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [candidateId]);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <div className="bg-green-100 p-3 rounded-xl">
            <History className="text-green-700" size={25} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Chat History</h1>
            <p className="text-gray-500 mt-1">Your previous AI conversations</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        {!candidateId && (
          <p className="text-orange-600 bg-orange-50 p-4 rounded-xl">
            Please upload your resume first to view chat history.
          </p>
        )}

        {loading && (
          <div className="flex items-center justify-center gap-3 py-10 text-gray-500">
            <LoaderCircle className="animate-spin" />
            Loading conversations...
          </div>
        )}

        {error && (
          <p className="text-red-600 bg-red-50 p-4 rounded-xl">{error}</p>
        )}

        {!loading && !error && candidateId && messages.length === 0 && (
          <div className="text-center py-12">
            <Bot size={45} className="mx-auto text-green-600 mb-4" />
            <h2 className="text-lg font-semibold text-gray-800">
              No conversations yet
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Start chatting with your AI Assistant to see your history here.
            </p>
          </div>
        )}

        {!loading && messages.length > 0 && (
          <div className="space-y-5">
            {messages.map((msg, index) => {
              const isUser = msg.role === "user";

              return (
                <div
                  key={msg._id || index}
                  className={`flex items-start gap-3 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="bg-green-100 p-2 rounded-full">
                      <Bot size={20} className="text-green-700" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] p-4 rounded-2xl ${
                      isUser
                        ? "bg-green-100 text-gray-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <p className="text-xs font-semibold mb-2 opacity-60">
                      {isUser ? "You" : "AI Assistant"}
                    </p>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>

                  {isUser && (
                    <div className="bg-gray-100 p-2 rounded-full">
                      <User size={20} className="text-gray-600" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatHistory;
