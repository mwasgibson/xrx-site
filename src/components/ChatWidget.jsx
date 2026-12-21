import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, RotateCcw, X } from "lucide-react";
import { EMAIL } from "../lib/utils";
import { useCopy } from "../lib/copy";

const REPLIES = [
  {
    test: /(quote|price|cost)/i,
    key: "copy.chat_widget.reply_quote",
    fallback:
      "Use the contact form and include the device or service you need. We respond with a formal quote — this site does not list live prices.",
  },
  {
    test: /(toner|drum|supply|supplies)/i,
    key: "copy.chat_widget.reply_toner",
    fallback:
      "We supply genuine Xerox toner and drums. Share your machine model on the contact or support form and we will confirm the correct part.",
  },
  {
    test: /(support|error|fault|broken|repair)/i,
    key: "copy.chat_widget.reply_support",
    fallback:
      "Open the Support page and submit a technical request with model, serial (if known) and a short description of the issue.",
  },
  {
    test: /(hours|open|location|address|where)/i,
    key: "copy.chat_widget.reply_location",
    fallback:
      "We are at Centenary House, Westlands, Nairobi. Business hours are Mon–Fri, 8:00 AM – 5:00 PM EAT.",
  },
];

const INITIAL_TEXT =
  "Hi — ask about quotes, toners, support or our Westlands office. For live help use WhatsApp.";

function makeInitialLog(t) {
  return [
    {
      role: "bot",
      text: t("copy.chat_widget.initial_message", INITIAL_TEXT),
    },
  ];
}

export default function ChatWidget() {
  const t = useCopy();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [footerVisible, setFooterVisible] = useState(false);
  const [showQuick, setShowQuick] = useState(true);
  const [log, setLog] = useState(() => makeInitialLog(t));
  const logRef = useRef(null);

  useEffect(() => {
    if (!open || !logRef.current) return;
    logRef.current.scrollTo({
      top: logRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [log, open]);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
    });
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const quick = useMemo(
    () => [
      t("copy.chat_widget.quick_quote", "How do I get a quote?"),
      t("copy.chat_widget.quick_toner", "Do you stock genuine toner?"),
      t("copy.chat_widget.quick_location", "Where is your office?"),
    ],
    [t],
  );

  function respond(text) {
    const match = REPLIES.find((r) => r.test.test(text));
    const answer = match
      ? t(match.key, match.fallback)
      : `${t(
          "copy.chat_widget.reply_fallback_prefix",
          "I can help with common questions. For anything specific, email ",
        )}${EMAIL}${t("copy.chat_widget.reply_fallback_suffix", " or WhatsApp us.")}`;
    setLog((prev) => [
      ...prev,
      { role: "user", text },
      { role: "bot", text: answer },
    ]);
  }

  function resetChat() {
    setLog(makeInitialLog(t));
    setShowQuick(true);
    setInput("");
  }

  function onSubmit(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    respond(text);
  }

  if (!open && footerVisible) return null;

  return (
    <div style={{ position: "fixed", right: 18, bottom: 18, zIndex: 40 }}>
      {open ? (
        <div
          style={{
            width: 320,
            maxWidth: "calc(100vw - 32px)",
            background: "#111",
            color: "#F0F4F5",
            borderRadius: 14,
            border: "1px solid #333",
            boxShadow: "0 16px 40px rgba(0,0,0,.35)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 14px",
              borderBottom: "1px solid #2a2a2a",
            }}
          >
            <strong style={{ fontSize: 14 }}>{t("copy.chat_widget.title", "XRX assistant")}</strong>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {log.length > 1 && (
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Start new chat"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    background: "#1c1c1c",
                    border: "1px solid #333",
                    borderRadius: 999,
                    padding: "4px 8px",
                    color: "#F0F4F5",
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>{t("copy.chat_widget.new_chat", "New chat")}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                style={{
                  background: "transparent",
                  border: 0,
                  color: "inherit",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>
          <div
            ref={logRef}
            style={{
              maxHeight: 260,
              overflow: "auto",
              padding: 12,
              display: "grid",
              gap: 8,
            }}
          >
            {log.map((entry, index) => (
              <p
                key={`${entry.role}-${index}`}
                style={{
                  margin: 0,
                  padding: "8px 10px",
                  borderRadius: 10,
                  background:
                    entry.role === "bot" ? "#1c1c1c" : "rgba(244,123,32,0.18)",
                  fontSize: 13,
                  lineHeight: 1.45,
                }}
              >
                {entry.text}
              </p>
            ))}
          </div>
          {showQuick && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 6,
                padding: "0 12px 10px",
              }}
            >
              {quick.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setShowQuick(false);
                    respond(q);
                  }}
                  style={{
                    border: "1px solid #3a3a3a",
                    background: "#171717",
                    color: "#F0F4F5",
                    borderRadius: 999,
                    padding: "6px 10px",
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={onSubmit}
            style={{
              display: "flex",
              gap: 8,
              padding: 12,
              borderTop: "1px solid #2a2a2a",
            }}
          >
            <input
              aria-label="Ask XRX support a question"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("copy.chat_widget.input_placeholder", "Ask a question")}
              style={{
                flex: 1,
                minHeight: 40,
                borderRadius: 8,
                border: "1px solid #3a3a3a",
                background: "#171717",
                color: "#fff",
                padding: "0 10px",
              }}
            />
            <button
              className="btn"
              type="submit"
              style={{ minHeight: 40, padding: "0 12px" }}
            >
              {t("copy.chat_widget.send", "Send")}
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          className="btn"
          onClick={() => setOpen(true)}
          aria-label="Open chat assistant"
          style={{
            borderRadius: 999,
            boxShadow: "0 10px 28px rgba(0,0,0,.25)",
          }}
        >
          <MessageCircle size={18} /> {t("copy.chat_widget.open_button", "Chat")}
        </button>
      )}
    </div>
  );
}
