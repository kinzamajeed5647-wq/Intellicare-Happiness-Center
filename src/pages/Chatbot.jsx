
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  LayoutDashboard,
  MessageCircle,
  Users,
  CalendarDays,
  BookHeart,
  LogOut,
  Send,
  Sparkles,
  Bot,
  User,
  Plus,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import "./Chatbot.css";

const suggestions = [
  "I'm feeling stressed about my studies",
  "I feel lonely and overwhelmed",
  "I need help with motivation",
  "I'm having difficulty adjusting to university life",
];

function getDemoReply(message) {
  const text = message.toLowerCase();

  if (text.includes("stress") || text.includes("exam") || text.includes("study")) {
    return "It sounds like your studies may be feeling overwhelming right now. Try breaking your work into smaller tasks and taking short breaks between study sessions. What part of your academic workload is worrying you the most?";
  }

  if (text.includes("lonely") || text.includes("alone")) {
    return "Thank you for sharing that with me. Feeling lonely can be difficult, especially during university life. You could start with a small connection, such as talking to a classmate or someone you trust. Would you like to explore ways to feel more connected?";
  }

  if (text.includes("motivation") || text.includes("motivated")) {
    return "It is okay to have days when motivation feels low. Try choosing one small task that you can complete today. Small steps can help you build momentum. What is one thing you would like to work on?";
  }

  if (text.includes("adjust") || text.includes("university")) {
    return "Adjusting to university life can take time. New routines, people and responsibilities can feel challenging. Give yourself time, and consider connecting with someone you trust or a university support professional.";
  }

  return "Thank you for sharing this with IntelliCare. Your feelings matter, and you deserve support. Could you tell me a little more about what has been troubling you? I can also help you explore suitable university support resources.";
}

function Chatbot() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hello! Welcome to IntelliCare. 💙 I'm here to listen and help you explore supportive next steps. How are you feeling today?",
    },
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage(text = input) {
    const cleanText = text.trim();
    if (!cleanText) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: cleanText,
    };

    const botMessage = {
      id: Date.now() + 1,
      sender: "bot",
      text: getDemoReply(cleanText),
    };

    setMessages((previous) => [...previous, userMessage, botMessage]);
    setInput("");
  }

  function clearChat() {
    setMessages([
      {
        id: Date.now(),
        sender: "bot",
        text: "Hello again! 💙 What would you like to talk about today?",
      },
    ]);
  }

  return (
    <div className="chat-page">
      <aside className="chat-sidebar">
        <div className="chat-brand">
          <span className="chat-brand-icon"><Heart /></span>
          <div>
            <strong>IntelliCare</strong>
            <small>HAPPINESS CENTER</small>
          </div>
        </div>

        <p className="chat-menu-label">MAIN MENU</p>

        <nav className="chat-navigation">
          <button onClick={() => navigate("/student-dashboard")}>
            <LayoutDashboard /> Dashboard
          </button>
          <button className="chat-nav-active">
            <MessageCircle /> AI Support
          </button>
          <button onClick={() => navigate("/professionals")}>
            <Users /> Professionals
          </button>
          <button onClick={() => navigate("/student-dashboard")}>
            <CalendarDays /> Appointments
          </button>
          <button onClick={() => navigate("/student-dashboard")}>
            <BookHeart /> Well-being
          </button>
        </nav>

        <button className="chat-logout" onClick={() => navigate("/")}>
          <LogOut /> Log out
        </button>
      </aside>

      <main className="chat-main">
        <header className="chat-topbar">
          <div className="chat-title-area">
            <button
              className="chat-back-button"
              onClick={() => navigate("/student-dashboard")}
              aria-label="Back to dashboard"
            >
              <ArrowLeft />
            </button>
            <div className="chat-bot-avatar"><Bot /></div>
            <div>
              <h2>IntelliCare AI Support</h2>
              <span><i /> Here to listen and support you</span>
            </div>
          </div>

          <button className="new-chat-button" onClick={clearChat}>
            <Plus size={17} /> New chat
          </button>
        </header>

        <section className="chat-content">
          <div className="chat-intro">
            <div className="chat-intro-icon"><Sparkles /></div>
            <span className="chat-eyebrow">YOUR SAFE SPACE</span>
            <h1>It's okay to talk about it.</h1>
            <p>
              Share what's on your mind. You can take things one step at a time.
            </p>
          </div>

          <div className="chat-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-message ${message.sender === "user" ? "user-message" : "bot-message"}`}
              >
                <div className="message-avatar">
                  {message.sender === "bot" ? <Bot size={19} /> : <User size={19} />}
                </div>
                <div className="message-bubble">
                  <span className="message-sender">
                    {message.sender === "bot" ? "IntelliCare" : "You"}
                  </span>
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {messages.length === 1 && (
            <div className="chat-suggestions">
              <span>NOT SURE WHERE TO START?</span>
              <div className="suggestion-list">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="chat-composer">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Share what's on your mind..."
                aria-label="Type your message"
              />
              <button type="submit" disabled={!input.trim()} aria-label="Send message">
                <Send size={19} />
              </button>
            </form>
            <div className="chat-privacy-note">
              <ShieldCheck size={14} />
              <span>
                This is a demo supportive assistant, not a clinical or emergency service.
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Chatbot;
