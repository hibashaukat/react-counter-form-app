import { useState } from 'react';
import '../styles/Form.css';

export default function Form() {
  const [name, setName]           = useState('');
  const [email, setEmail]         = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]         = useState('');

  function handleSubmit() {
    if (!name || !email) {
      setError('Please fill in all fields!');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  function handleReset() {
    setName('');
    setEmail('');
    setSubmitted(false);
    setError('');
  }

  return (
    <div className="form-card">
      <h2>📋 Simple Form</h2>

      {submitted ? (
        <div className="success-box">
          <p className="success-title">✅ Form Submitted!</p>
          <p className="success-detail"><b>Name:</b> {name}</p>
          <p className="success-detail"><b>Email:</b> {email}</p>
          <button className="reset-btn" onClick={handleReset}>Fill Again</button>
        </div>
      ) : (
        <div className="form-box">
          <label className="form-label">Your Name</label>
          <input
            className="form-input"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="form-label">Email Address</label>
          <input
            className="form-input"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {error && <p className="error-msg">{error}</p>}

          <button className="submit-btn" onClick={handleSubmit}>Submit →</button>
        </div>
      )}
    </div>
  );
}