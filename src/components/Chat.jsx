import { useEffect, useState } from 'react';
import './Chat.css';

const Chat = () => {
  const [message, setMessage] = useState([]);
  const [input, setInput] = useState("");
  const [lastIndex, setLastIndex] = useState(null);
  const [showDelete, setShowDelete] = useState(false);  

  const InputHandler = () => {
    if (input.trim() === "") return;

    const newIndex = message.length;
    setMessage((prev) => [...prev, input]);
    setLastIndex(newIndex);
    setShowDelete(true);

    setTimeout(() => {
      setShowDelete(false);
    }, 2000);

    setInput("");
  };

  const deleteHandler = (ind) => {
    const updated = message.filter((_, i) => i !== ind);
    setMessage(updated);

    setLastIndex(updated.length - 1);
  };

  return (
    <div className="chat-container">
      <h1>Mini Chat App</h1>

      <div className="msg-container">
        {message.map((msg, ind) => (
          <div className="msg-box" key={ind}>

            {lastIndex === ind && showDelete && (
              <img
                className="delete-icon"
                src="/delete.png"
                alt="delete"
                onClick={() => deleteHandler(ind)}
              />
            )}

            <p className="msgs">{msg}</p>
          </div>
        ))}
      </div>

      <div className="inputs">
        <input
          type="text"
          placeholder="Enter your message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <img
          className="send-icon"
          src="/send.png"
          alt="send"
          onClick={InputHandler}
        />
      </div>
    </div>
  );
};

export default Chat;
