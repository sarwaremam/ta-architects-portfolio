import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const INITIAL_MESSAGES = [
  {
    sender: "bot",
    text: "Welcome to T.A Architect & Planner. How can I help you today?",
  },
];

const QUICK_REPLIES = [
  "Services",
  "Projects",
  "Healthcare Design",
  "Contact Studio",
];

function getBotReply(input) {
  const text = input.trim().toLowerCase();

  if (/\b(hi|hello|hey)\b/i.test(text)) {
    return "Hi there! I'm the T.A Studio Assistant. Ask me about our Services, Projects, Healthcare Design, or how to get in touch.";
  }

  if (text.includes("service") || text.includes("do")) {
    return "We offer Architecture, Interior Design, Residential Design, Healthcare Design, and Space Planning.";
  }

  if (text.includes("healthcare") || text.includes("clinic") || text.includes("hospital")) {
    return "Our featured healthcare concept is Serene Care Wellness Clinic in Patna—designed around daylight, acoustic comfort, and calm wayfinding.";
  }

  if (text.includes("project") || text.includes("portfolio") || text.includes("work")) {
    return "We have 5 concept projects across Residential, Commercial, Interior, and Healthcare design. Check the Projects section to explore drawings and materials.";
  }

  if (text.includes("contact") || text.includes("email") || text.includes("inquiry") || text.includes("talk")) {
    return "You can reach us at tafeem.jmi@gmail.com or submit your project details on the Let's Talk page.";
  }

  if (text.includes("location") || text.includes("where") || text.includes("patna")) {
    return "T.A Architect & Planner is based in Patna, India, and takes on concept and planning inquiries across India.";
  }

  return "Thanks for reaching out! You can ask about our Services, Projects, Healthcare Design, or visit the Contact page to start a conversation.";
}

function StudioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTop =
          messagesContainerRef.current.scrollHeight;
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [messages, isOpen]);




  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { sender: "user", text: trimmed };
    const botMsg = { sender: "bot", text: getBotReply(trimmed) };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window" role="dialog" aria-label="Studio Assistant">
          <div className="chatbot-header">
            <div>
              <strong>T.A Studio Assistant</strong>
              <span>Ask about projects & services</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="chatbot-messages" ref={messagesContainerRef}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chatbot-bubble ${msg.sender}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chatbot-quick-replies">
            {QUICK_REPLIES.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (label === "Contact Studio") {
                    setIsOpen(false);
                    navigate("/contact");
                  } else {
                    sendMessage(label);
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <form
            className="chatbot-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Close" : "Chat with us"}
      </button>
    </div>
  );
}

export default StudioChatbot;
