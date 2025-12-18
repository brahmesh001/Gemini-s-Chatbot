import { useState } from 'react'
import './App.css'



function App() {
const [messages, setMessages] = useState([]);
const [input, setInput] = useState("");


const sendMessage = async () => {
if (!input) return;


setMessages([...messages, { role: "user", text: input }]);


const res = await fetch("http://localhost:5000/chat", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ message: input }),
});


const data = await res.json();
setMessages(prev => [...prev, { role: "bot", text: data.reply }]);
setInput("");
};


const uploadFile = async (e, type) => {
const formData = new FormData();
formData.append("file", e.target.files[0]);


await fetch(`http://localhost:5000/upload/${type}`, {
method: "POST",
body: formData,
});
};


const resetChat = async () => {
await fetch("http://localhost:5000/reset", { method: "POST" });
setMessages([]);
};


return (
<div className="chat-container">
<h2>Gemini Chatbot</h2>


<div className="chat-box">
{messages.map((m, i) => (
<div key={i} className={m.role}>{m.text}</div>
))}
</div>


<input value={input} onChange={e => setInput(e.target.value)} />
<button onClick={sendMessage}>Send</button>


<div className="controls">
<input type="file" accept=".pdf,.txt" onChange={e => uploadFile(e, "document")} />
<input type="file" accept="image/png,image/jpeg" onChange={e => uploadFile(e, "image")} />
<button onClick={resetChat}>New Chat</button>
</div>
</div>
);
}


export default App;