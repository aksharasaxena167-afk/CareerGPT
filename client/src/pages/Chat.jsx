import { useEffect, useState } from "react";
import ChatWindow from "../components/ChatWindow.jsx";
import { api } from "../services/api.js";

export default function Chat() {
  const [chats, setChats] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api("/chats").then((data) => {
      setChats(data);
      if (data[0]) {
        setActiveId(data[0]._id);
        setMessages(data[0].messages);
      }
    }).catch(() => {});
  }, []);

  function newChat() {
    setActiveId(null);
    setMessages([]);
  }

  async function send(content) {
    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setLoading(true);
    try {
      const data = await api("/chats/message", { method: "POST", body: { chatId: activeId, content } });
      setActiveId(data._id);
      setMessages(data.messages);
      setChats((current) => [data, ...current.filter((chat) => chat._id !== data._id)]);
    } finally {
      setLoading(false);
    }
  }

  async function rename(chat) {
    const title = window.prompt("Rename chat", chat.title);
    if (!title) return;
    const updated = await api(`/chats/${chat._id}`, { method: "PUT", body: { title } });
    setChats(chats.map((item) => (item._id === updated._id ? updated : item)));
  }

  async function remove(chat) {
    await api(`/chats/${chat._id}`, { method: "DELETE" });
    const rest = chats.filter((item) => item._id !== chat._id);
    setChats(rest);
    if (activeId === chat._id) {
      setActiveId(rest[0]?._id || null);
      setMessages(rest[0]?.messages || []);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[18rem_1fr]">
      <aside className="glass rounded-lg p-4">
        <button onClick={newChat} className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-slate-950">New Chat</button>
        <div className="mt-4 space-y-2">
          {chats.map((chat) => (
            <div key={chat._id} className={`rounded-lg border p-3 ${chat._id === activeId ? "border-primary bg-primary/10" : "border-white/10 bg-white/5"}`}>
              <button onClick={() => { setActiveId(chat._id); setMessages(chat.messages); }} className="block w-full truncate text-left text-sm">{chat.title}</button>
              <div className="mt-2 flex gap-2 text-xs text-slate-400">
                <button onClick={() => rename(chat)} className="hover:text-primary">Rename</button>
                <button onClick={() => remove(chat)} className="hover:text-red-300">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </aside>
      <ChatWindow messages={messages} onSend={send} loading={loading} />
    </div>
  );
}
