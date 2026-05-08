import { useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { initialMessages } from '../data/mockData.js';

function ChatPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [messageText, setMessageText] = useState('');

  function handleSend(event) {
    event.preventDefault();

    const trimmedMessage = messageText.trim();
    if (!trimmedMessage) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: Date.now(),
        sender: 'You',
        text: trimmedMessage,
        mine: true,
      },
    ]);
    setMessageText('');
  }

  return (
    <main className="page-shell chat-shell">
      <section className="page-heading compact">
        <p className="eyebrow">Chat</p>
        <h1>Keep the small updates flowing</h1>
      </section>

      <Card className="chat-card">
        <div className="message-list" aria-live="polite">
          {messages.map((message) => (
            <article
              className={`message-row ${message.mine ? 'message-own' : 'message-other'}`}
              key={message.id}
            >
              <div className="message-bubble">
                <span>{message.sender}</span>
                <p>{message.text}</p>
              </div>
            </article>
          ))}
        </div>

        <form className="chat-form" onSubmit={handleSend}>
          <input
            aria-label="Message"
            placeholder="Type a message"
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
          />
          <Button type="submit">Send</Button>
        </form>
      </Card>
    </main>
  );
}

export default ChatPage;
