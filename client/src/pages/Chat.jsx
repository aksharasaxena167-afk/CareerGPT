import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api } from "../services/api.js";
import ChatWindow from "../components/ChatWindow.jsx";
import DashboardIcon from "../components/dashboard/DashboardIcon.jsx";

const iconForChat = (title = "") => title.toLowerCase().includes("resume") ? "resume" : title.toLowerCase().includes("interview") ? "interview" : title.toLowerCase().includes("roadmap") ? "roadmap" : title.toLowerCase().includes("project") ? "project" : title.toLowerCase().includes("ats") ? "target" : "chat";

function relativeTime(timestamp) {
  if (!timestamp) return "";
  const minutes = Math.max(1, Math.round((Date.now() - new Date(timestamp).getTime()) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.round(minutes / 60)}h ago`;
  if (minutes < 10080) return `${Math.round(minutes / 1440)}d ago`;
  return new Date(timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function Chat() {
  const [chats, setChats] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [error, setError] = useState("");
  const creatingRef = useRef(false);

  useEffect(() => {
    api("/chats").then((data) => { setChats(data); if (data[0]) { setActiveId(data[0]._id); setMessages(data[0].messages || []); } }).catch(() => setError("Unable to load your saved conversations."));
  }, []);

  const visibleChats = useMemo(() => chats.filter((chat) => (chat.title || "New career chat").toLowerCase().includes(search.toLowerCase().trim())), [chats, search]);
  const newChat = useCallback(async () => {
    if (creatingRef.current) return;
    creatingRef.current = true;
    setError("");
    setActiveId(null);
    setMessages([]);
    setHistoryOpen(false);
    try {
      const chat = await api("/chats", { method: "POST" });
      setChats((current) => [chat, ...current.filter((item) => item._id !== chat._id)]);
      setActiveId(chat._id);
      setMessages([]);
      setHistoryOpen(false);
    } catch (requestError) {
      setError(requestError.message || "Unable to start a new conversation.");
    } finally {
      creatingRef.current = false;
    }
  }, []);
  useEffect(() => {
    const handleNewChat = () => { void newChat(); };
    window.addEventListener("careergpt:new-chat", handleNewChat);
    return () => window.removeEventListener("careergpt:new-chat", handleNewChat);
  }, [newChat]);
  function selectChat(chat) { setActiveId(chat._id); setMessages(chat.messages || []); setError(""); setHistoryOpen(false); }
  async function send(content) {
    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages); setLoading(true); setError("");
    try { const data = await api("/chats/message", { method: "POST", body: { chatId: activeId, content } }); setActiveId(data._id); setMessages(data.messages); setChats((current) => [data, ...current.filter((chat) => chat._id !== data._id)]); }
    catch (err) { setMessages(messages); setError(err.message || "Unable to send your message."); }
    finally { setLoading(false); }
  }
  async function rename(chat) { const title = window.prompt("Rename chat", chat.title); if (!title?.trim()) return; const updated = await api(`/chats/${chat._id}`, { method: "PUT", body: { title: title.trim() } }); setChats((current) => current.map((item) => item._id === updated._id ? updated : item)); }
  async function remove(chat) { await api(`/chats/${chat._id}`, { method: "DELETE" }); const rest = chats.filter((item) => item._id !== chat._id); setChats(rest); if (activeId === chat._id) { setActiveId(rest[0]?._id || null); setMessages(rest[0]?.messages || []); } }

  return <div className="chat-page">{error && <div className="chat-toast" role="status">{error}</div>}<button type="button" className="chat-history-toggle" onClick={() => setHistoryOpen(!historyOpen)}><DashboardIcon name="chat" size={16} /> {historyOpen ? "Hide" : "Show"} conversations</button>{historyOpen && <button type="button" className="chat-history-overlay" aria-label="Close conversations" onClick={() => setHistoryOpen(false)} />}
    <aside className={`chat-history-panel ${historyOpen ? "is-open" : ""}`}><div className="chat-history-top"><div className="chat-history-title"><div><p className="chat-overline">YOUR WORKSPACE</p><h2>Conversations</h2></div><span>{chats.length}</span></div><label className="chat-search"><DashboardIcon name="search" size={16} /><input aria-label="Search chats" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search chats..." /></label></div><div className="chat-history-list">{visibleChats.length ? visibleChats.map((chat) => <div key={chat._id} className={`chat-history-item ${chat._id === activeId ? "is-active" : ""}`}><button type="button" className="chat-history-select" onClick={() => selectChat(chat)}><span className={`chat-history-icon ${iconForChat(chat.title)}`}><DashboardIcon name={iconForChat(chat.title)} size={16} /></span><span><strong>{chat.title || "New career chat"}</strong><small>{relativeTime(chat.updatedAt || chat.createdAt)}</small></span></button><div className="chat-history-actions"><button type="button" onClick={() => rename(chat)} aria-label={`Rename ${chat.title}`}>•••</button><div className="chat-history-menu"><button type="button" onClick={() => rename(chat)}>Rename</button><button type="button" onClick={() => remove(chat)}>Delete</button></div></div></div>) : <div className="chat-history-empty"><DashboardIcon name="chat" size={21} /><p>{search ? "No chats match your search." : "Your saved conversations will appear here."}</p></div>}</div><div className="chat-history-footer"><button type="button" onClick={() => void newChat()} disabled={creatingRef.current}><DashboardIcon name="plus" size={15} /> New Chat</button><span>Saved automatically</span></div></aside>
    <ChatWindow messages={messages} onSend={send} loading={loading} />
  </div>;
}
