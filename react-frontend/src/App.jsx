import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    if (!text.trim()) {
      setError('Please enter some text to summarize.');
      return;
    }

    setLoading(true);
    setError('');
    setSummary('');

    try {
      const response = await axios.post('http://localhost:5000/api/summarize', {
        text,
      });
      setSummary(response.data.summary);
    } catch (err) {
      console.error(err);
      setError('Failed to summarize text. Ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>AI Text Summarizer</h1>
      <p>Enter your complex text below to get a simplified summary perfectly fit for a second-grader!</p>
      
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text here..."
        disabled={loading}
      />
      
      {error && <p className="error">{error}</p>}
      
      <button onClick={handleSummarize} disabled={loading}>
        {loading ? 'Summarizing...' : 'Summarize Text'}
      </button>
      
      {summary && (
        <div className="result">
          <h3>Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default App;