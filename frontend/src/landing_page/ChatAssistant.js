import React, { useEffect, useRef, useState } from "react";
import { BRAND } from "@stocknest/brand";
import config from "../config";

function ChatAssistant({ isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || isSending) return;

    const userMessage = { role: "user", text };
    const conversation = [
      ...messages.filter((message) => message.role === "user" || message.role === "model"),
      userMessage,
    ].slice(-12);

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setDraft("");
    setError("");
    setIsSending(true);

    try {
      const apiUrl = `${config.apiUrl.replace(/\/+$/, "")}/api/chat`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });
      let data;
      try {
        data = await response.json();
      } catch {
        if (response.status === 404) {
          throw new Error("The assistant endpoint is unavailable. Restart the backend from the project backend folder.");
        }
        throw new Error("The assistant returned an unreadable response. Please try again.");
      }

      if (!response.ok) {
        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "The assistant could not answer right now. Please try again."
        );
      }
      if (typeof data?.reply !== "string" || !data.reply.trim()) {
        throw new Error("The assistant returned an empty reply. Please try again.");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "model", text: data.reply.trim() },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The assistant is unavailable. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <section
      className="ai-chat-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="ai-chat-title"
    >
      <header className="ai-chat-header">
        <div className="ai-chat-identity">
          <img
            className="ai-chat-avatar"
            src="/media/images/tradebuddy-avatar.png"
            alt=""
          />
          <div className="ai-chat-identity-copy">
            <p className="ai-chat-eyebrow">AI assistant</p>
            <h2 id="ai-chat-title">{BRAND.bot}</h2>
            <span className="ai-chat-tagline">{BRAND.tagline}</span>
          </div>
        </div>
        <button
          type="button"
          className="ai-chat-close"
          aria-label="Close AI assistant"
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </header>
      <div className="ai-chat-messages" ref={messagesRef} aria-live="polite">
        <div className="ai-chat-welcome">
          <img
            className="ai-chat-welcome-avatar"
            src="/media/images/tradebuddy-avatar.png"
            alt=""
          />
          <div className="ai-chat-welcome-bubble">
            <span className="ai-chat-sender">{BRAND.bot}</span>
            <p className="ai-chat-intro">
              Hi, I’m {BRAND.bot}. {BRAND.tagline}. Ask about using this demo,
              its sample data, or navigating the pages.
            </p>
          </div>
        </div>
        {messages.length === 0 && (
          <div className="ai-chat-suggestions" aria-label="Suggested questions">
            {["How does this demo work?", "Are the prices live?"].map((question) => (
              <button
                type="button"
                key={question}
                onClick={() => {
                  setDraft(question);
                  inputRef.current?.focus();
                }}
              >
                {question}
              </button>
            ))}
          </div>
        )}
        {messages.map((message, index) => (
          message.role === "model" ? (
            <div
              className="ai-chat-message-row ai-chat-message-row-model"
              key={`${message.role}-${index}`}
            >
              <img
                className="ai-chat-message-avatar"
                src="/media/images/tradebuddy-avatar.png"
                alt=""
              />
              <div className="ai-chat-message ai-chat-message-model">
                {message.text}
              </div>
            </div>
          ) : (
            <div
              className={`ai-chat-message ai-chat-message-${message.role}`}
              key={`${message.role}-${index}`}
            >
              {message.text}
            </div>
          )
        ))}
        {isSending && <p className="ai-chat-status" role="status">{BRAND.bot} is replying…</p>}
      </div>
      {error && <p className="ai-chat-error" role="alert">{error}</p>}
      <p className="ai-chat-disclaimer">
        Gemini processes your message. Don’t share passwords or account details.
        Replies are not financial advice.
      </p>
      <form className="ai-chat-composer" onSubmit={sendMessage}>
        <label className="visually-hidden" htmlFor="ai-chat-input">
          Message {BRAND.bot}
        </label>
        <input
          id="ai-chat-input"
          ref={inputRef}
          type="text"
          value={draft}
          maxLength={2000}
          placeholder="Ask a question"
          onChange={(event) => setDraft(event.target.value)}
          disabled={isSending}
        />
        <button type="submit" disabled={!draft.trim() || isSending}>
          <span className="visually-hidden">Send message</span>
          <i className="fa-solid fa-paper-plane" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}

export default ChatAssistant;
