import { useState, useRef, useEffect } from "react"
import ReactMarkdown from "react-markdown"
import { streamChatMessage } from "../services/chatApi"


export default function ChatWindow() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Welcome to **Nexora AI**. How can I help you today?",
        },
    ])
    const [input, setInput] = useState("")
    const [loading, setLoading] = useState(false)
    const bottomRef = useRef(null)

    // Auto-scroll to the latest message whenever messages update
    useEffect(() => {
        bottomRef.current.scrollIntoView({ behavior: "smooth" })
    }, [messages, loading])

    const handleSubmit = async (e) => {
        e.preventDefault()
        const trimmed = input.trim()
        if (!trimmed || loading) return

        // 1. Add user bubble + an empty assistant placeholder bubble to stream into
        setMessages((prev) => [
            ...prev,
            { role: "user", content: trimmed },
            { role: "assistant", content: "" }
        ])
        setInput("")
        setLoading(true)


        try {
            // 2. Append each incoming token directly onto the last assistant message
            await streamChatMessage(trimmed, (token) => {
                setMessages((prev) => {
                    const updated = [...prev]
                    const lastIndex = updated.length - 1
                    updated[lastIndex] = {
                        ...updated[lastIndex],
                        content: updated[lastIndex].content + token,
                    }

                    return updated
                })
            })

        } catch (error) {
            setMessages((prev) => {
                const updated = [...prev]
                const lastIndex = updated.length - 1

                updated[lastIndex] = {
                    role: "assistant",
                    content: `⚠️ ${error.message || "Could not connect to server."}`,
                }

                return updated
            })
        } finally {
            setLoading(false)
        }
    }


    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                height: "520px",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                backgroundColor: "#ffffff",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
                overflow: "hidden",
            }}
        >
            {/* Message List */}
            <div
                style={{
                    flex: 1,
                    padding: "20px",
                    overflowY: "auto",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                }}
            >
                {messages.map((msg, index) => {
                    const isUser = msg.role === "user";
                    return (
                        <div
                            key={index}
                            style={{
                                alignSelf: isUser ? "flex-end" : "flex-start",
                                backgroundColor: isUser ? "#2563eb" : "#f3f4f6",
                                color: isUser ? "#ffffff" : "#111827",
                                padding: "10px 14px",
                                borderRadius: isUser
                                    ? "14px 14px 4px 14px"
                                    : "14px 14px 14px 4px",
                                maxWidth: "78%",
                                lineHeight: "1.5",
                                fontSize: "15px",
                                wordBreak: "break-word",
                            }}
                        >
                            {isUser ? (
                                <span style={{ whiteSpace: "pre-wrap" }}>{msg.content}</span>
                            ) : msg.content ? (
                                <div className="markdown-body">
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                            ) : (
                                <span style={{ color: "#6b7280", fontStyle: "italic" }}>
                                    Nexora AI is thinking...
                                </span>
                            )}
                        </div>
                    );
                })}

                <div ref={bottomRef} />
            </div>

            {/* Input Form */}
            <form
                onSubmit={handleSubmit}
                style={{
                    display: "flex",
                    gap: "10px",
                    padding: "14px",
                    borderTop: "1px solid #e5e7eb",
                    backgroundColor: "#f9fafb",
                }}
            >
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Nexora AI anything..."
                    disabled={loading}
                    style={{
                        flex: 1,
                        padding: "10px 14px",
                        borderRadius: "8px",
                        border: "1px solid #d1d5db",
                        fontSize: "15px",
                        outline: "none",
                    }}
                />
                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    style={{
                        padding: "10px 20px",
                        borderRadius: "8px",
                        border: "none",
                        backgroundColor: loading || !input.trim() ? "#93c5fd" : "#2563eb",
                        color: "#ffffff",
                        fontWeight: "600",
                        fontSize: "15px",
                        cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                    }}
                >
                    Send
                </button>
            </form>
        </div>
    );
}