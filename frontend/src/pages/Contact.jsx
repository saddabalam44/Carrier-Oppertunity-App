import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [loading, setLoading] = useState(false);

  const { name, email, message } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      const res = await axios.post('http://localhost:5000/api/contact', formData);
      setStatus({ type: 'success', msg: res.data.msg });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ 
        type: 'error', 
        msg: err.response?.data?.msg || 'Something went wrong. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container glass">
        <h2>Contact Us</h2>
        <p>If you have any questions or feedback, feel free to reach out!</p>

        {status.msg && (
          <div className={`status-message ${status.type}`}>
            {status.msg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={name}
              onChange={onChange}
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={email}
              onChange={onChange}
              required 
            />
          </div>

          <div className="input-group">
            <label htmlFor="message">Your Message</label>
            <textarea 
              id="message" 
              name="message" 
              rows="5" 
              value={message}
              onChange={onChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Sending...' : 'Submit Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
