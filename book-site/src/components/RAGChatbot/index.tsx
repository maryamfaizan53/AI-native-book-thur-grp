import React, { useState, useEffect } from 'react';
import styles from './styles.module.css';

interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
}

const RAGChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem('chatbotMessages');
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      }
    } catch (error) {
      console.error('Failed to load messages from localStorage:', error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('chatbotMessages', JSON.stringify(messages));
    } catch (error) {
      console.error('Failed to save messages to localStorage:', error);
    }
  }, [messages]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const sendMessage = async (message: string, mode: 'full' | 'selected', context?: string) => {
    if (!message.trim()) return;

    const newUserMessage: ChatMessage = { text: message, sender: 'user' };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const endpoint = mode === 'full' ? '/query' : '/query-selected';
      const body = { query: message, context };

      // Assuming your FastAPI backend is running on http://127.0.0.1:8000
      const response = await fetch(`http://127.0.0.1:8000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      const botResponse: ChatMessage = { text: data.response || data.error || 'Error: No response from bot.', sender: 'bot' };
      setMessages((prevMessages) => [...prevMessages, botResponse]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prevMessages) => [...prevMessages, { text: 'Error: Could not connect to chatbot backend.', sender: 'bot' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessage(input, 'full'); // Default to full context mode for now
    }
  };

  return (
    <div className={styles.chatbotContainer}>
      <h3>RAG Chatbot</h3>
      <div className={styles.chatWindow}>
        {messages.map((msg, index) => (
          <div key={index} className={`${styles.chatMessage} ${styles[msg.sender]}`}>
            {msg.text}
          </div>
        ))}
        {isLoading && <div className={styles.chatMessage}>Bot is typing...</div>}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Ask a question about the book..."
        className={styles.chatInput}
        disabled={isLoading}
      />
      <button onClick={() => sendMessage(input, 'full')} disabled={isLoading}>Send (Full Context)</button>
      {/* Future: Add button for selected-text mode */}
    </div>
  );
};

export default RAGChatbot;
