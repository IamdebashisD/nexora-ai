const API_BASE_URL = "http://localhost:8000"

/**
 * Sends a user message to the Nexora AI FastAPI backend and returns the reply.
 * @param {string} message
 * @returns {Promise<string>}
 */

export async function sendChatMessage(message) {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.detail || "Failed to get a response from Nexora AI.")
    }

    return data.reply
}


/**
 * Streams tokens word-by-word from FastAPI's SSE endpoint (/api/chat/stream).
 * @param {string} message
 * @param {(token: string) => void} onToken - Called every time a new text chunk arrives
 */
export async function streamChatMessage(message, onToken) {
    const response = await fetch(`${API_BASE_URL}/api/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
    })

    if (!response.ok) {
        const errorData = response.json().catch(() => ({}))
        throw new Error(errorData.detail || "Failed to connect to Nexora AI stream.")
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder("utf-8")
    let buffer = ""

    while (true) {
        const { value, done } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const events = buffer.split(/\r?\n\r?\n/)
        buffer = events.pop() || ""  // Keep any incomplete trailing frame in buffer

        for (const event of events) {
            const line = event.trim()
            if (!line.startsWith("data: ")) continue

            const payload = line.slice(6)
            if (payload === "[DONE]") return

            const parsed = JSON.parse(payload)
            if (parsed.error) throw new Error(parsed.error)
            if (parsed.token) onToken(parsed.token)
        }
    }
}