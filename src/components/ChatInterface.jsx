import React, { useState } from 'react';
import { queryLogs } from '../services/api';
import './ChatInterface.css';

const ChatInterface = () => {
    const [prompt, setPrompt] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const data = await queryLogs(prompt);
            setResult(data);
        } catch (err) {
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chat-container">
            <form onSubmit={handleSubmit} className="input-area">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Get more details for trace id 241c7988..."
                    disabled={loading}
                    rows={4}
                />
                <button type="submit" disabled={loading || !prompt.trim()}>
                    {loading ? 'Analyzing...' : 'Query Logs'}
                </button>
            </form>

            {error && (
                <div className="error-message">
                    <strong>Error:</strong> {error}
                </div>
            )}

            {result && (
                <div className="result-area">
                    <h3>Result</h3>
                    <div
                        className="response-content"
                        dangerouslySetInnerHTML={{ __html: result.response || 'No response available' }}
                    />
                </div>
            )}
        </div>
    );
};

export default ChatInterface;
