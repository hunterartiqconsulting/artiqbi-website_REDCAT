// src/pages/admin/ContactMessages.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Reply modal state
  const [replyTo, setReplyTo] = useState(null); // the message being replied to
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from("contact_submissions")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching messages:", error);
      } else {
        setMessages(data || []);
      }
      setLoading(false);
    };

    fetchMessages();
  }, []);

  // 🔹 Update status handler
  const updateStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from("contact_submissions")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      console.error("Error updating status:", error);
    } else {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id ? { ...msg, status: newStatus } : msg
        )
      );
    }
  };

  // 🔹 Send reply via Edge Function
  const sendReply = async () => {
    if (!replyTo) return;
    setSending(true);

    try {
      const res = await fetch("/functions/v1/send-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: replyTo.email,
          subject,
          body,
          submissionId: replyTo.id,
          adminEmail: "admin@yourdomain.com", // change this if you want dynamic admin identity
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send reply");

      alert("Reply sent successfully!");
      setReplyTo(null);
      setSubject("");
      setBody("");
    } catch (err) {
      console.error("Error sending reply:", err);
      alert("Failed to send reply. Check console for details.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Contact Messages</h1>

      {loading ? (
        <p>Loading...</p>
      ) : messages.length === 0 ? (
        <p className="text-gray-500">No messages yet.</p>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className="bg-white shadow rounded-lg p-6 border border-gray-200"
            >
              <h2 className="text-xl font-semibold">{m.name}</h2>
              <p className="text-gray-600 mb-2">{m.email}</p>
              <p className="text-gray-800 mb-4">{m.message}</p>
              <p className="text-sm text-gray-500">
                {new Date(m.created_at).toLocaleString()}
              </p>

              {/* Status + Reply */}
              <div className="flex items-center gap-4 mt-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    m.status === "new"
                      ? "bg-red-100 text-red-700"
                      : m.status === "in-progress"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {m.status || "new"}
                </span>

                <select
                  value={m.status || "new"}
                  onChange={(e) => updateStatus(m.id, e.target.value)}
                  className="border border-gray-300 rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-blue-600"
                >
                  <option value="new">New</option>
                  <option value="in-progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>

                <button
                  onClick={() => setReplyTo(m)}
                  className="ml-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Reply
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 🔹 Reply Modal */}
      {replyTo && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative">
            <button
              onClick={() => setReplyTo(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <h2 className="text-xl font-semibold mb-4">
              Replying to {replyTo.email}
            </h2>
            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"
            />
            <textarea
              rows={6}
              placeholder="Write your reply..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"
            />
            <button
              onClick={sendReply}
              disabled={sending}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send Reply"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactMessages;
