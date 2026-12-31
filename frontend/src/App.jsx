import ChatWindow from './components/ChatWindow'

function App() {
    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "#f3f4f6",
                padding: "32px 16px",
                fontFamily:
                    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
        >
            <div style={{ maxWidth: "720px", margin: "0 auto" }}>
                <header style={{ marginBottom: "20px", textAlign: "center" }}>
                    <h1
                        style={{
                            margin: "0 0 6px 0",
                            fontSize: "28px",
                            fontWeight: "700",
                            color: "#111827",
                        }}
                    >
                        Nexora AI
                    </h1>
                    <p style={{ margin: 0, color: "#6b7280", fontSize: "15px" }}>
                        Intelligent Conversations. Simplified.
                    </p>
                </header>

                <ChatWindow />
            </div>
        </div>
    );
}

export default App
