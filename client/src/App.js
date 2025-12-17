import React, { useState } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    setLoading(true);

    const res = await fetch('http://localhost:5000/api/message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: input })
    });

    const data = await res.json();
    setMessages(prev => [...prev, { sender: 'bot', text: data.reply }]);
    setLoading(false);
    setInput('');
  };

  return (
    <main style={{ maxWidth: 600, margin: 'auto', padding: 16 }}>
      <h1>Sun Tzu Chatbot</h1>

      <section role="log" aria-live="polite" style={{ border: '1px solid #ccc', height: 300, overflowY: 'auto', padding: 8 }}>
        {messages.map((m, i) => (
          <div key={i}>
            <strong>{m.sender === 'user' ? 'You' : 'Sun Tzu'}:</strong> {m.text}
          </div>
        ))}
        {loading && <em>Sun Tzu is thinking...</em>}
      </section>

      <div>
        <input
          aria-label="Chat input"
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button aria-label="Send message" onClick={sendMessage}>Send</button>
      </div>
    </main>
  );
}

export default App;
