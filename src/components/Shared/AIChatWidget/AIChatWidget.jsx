import React, { useState } from 'react';
import { FaRobot, FaPaperPlane, FaTimes, FaHeartbeat, FaStethoscope } from 'react-icons/fa';
import { getBaseUrl } from '../../../helpers/config/envConfig';
import './AIChatWidget.css';

const AIChatWidget = () => {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', text: 'Hi! I am your DoctorOnCall AI health assistant. Describe your symptoms or ask any health-related question.' },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const submitMessage = async () => {
        if (!input.trim()) return;
        const userText = input.trim();
        setMessages((prev) => [...prev, { role: 'user', text: userText }]);
        setInput('');
        setLoading(true);
        setError('');

        try {
            const response = await fetch(`${getBaseUrl()}/ai/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: userText }),
            });
            const body = await response.json();

            if (!response.ok) {
                throw new Error(body?.message || 'AI service error');
            }

            setMessages((prev) => [...prev, { role: 'assistant', text: body?.data?.response || 'I could not generate a response. Please try again.' }]);
        } catch (err) {
            console.error(err);
            setError('Unable to reach AI service. Please check your API setup.');
            setMessages((prev) => [...prev, { role: 'assistant', text: 'Sorry, I am having trouble responding right now.' }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            submitMessage();
        }
    };

    return (
        <div className={`ai-chat-widget ${open ? 'ai-chat-widget--open' : ''}`}>
            <div className="ai-chat-header" onClick={() => setOpen((prev) => !prev)}>
                <div className="ai-chat-title">
                    <FaRobot /> AI Health Chat
                </div>
                <button className="ai-chat-toggle" type="button">
                    {open ? <FaTimes /> : <FaHeartbeat />}
                </button>
            </div>

            {open && (
                <div className="ai-chat-body">
                    <div className="ai-chat-messages">
                        {messages.map((message, index) => (
                            <div key={index} className={`ai-chat-message ai-chat-message--${message.role}`}>
                                <div className="ai-chat-message__bubble">
                                    {message.text}
                                </div>
                            </div>
                        ))}
                    </div>
                    {error && <div className="ai-chat-error">{error}</div>}
                    <div className="ai-chat-controls">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask about symptoms, medicine advice, or doctor recommendations..."
                            rows={2}
                        />
                        <button type="button" onClick={submitMessage} disabled={loading || !input.trim()}>
                            {loading ? 'Sending...' : <><FaPaperPlane /> Send</>}
                        </button>
                    </div>
                    <div className="ai-chat-footer">
                        <FaStethoscope /> Powered by DoctorOnCall AI
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIChatWidget;
