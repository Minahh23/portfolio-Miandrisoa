import { useState } from 'react';

export default function Contact() {
  const [feedback, setFeedback] = useState('');
  const [isError, setIsError] = useState(false);

  function handleSubmit(e) {
    const form = e.target;
    const name = form.elements['name'].value.trim();
    const email = form.elements['email'].value.trim();
    const message = form.elements['message'].value.trim();

    if (!name || !email || !message) {
      setFeedback('Please complete all fields before sending.');
      setIsError(true);
      return;
    }

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setFeedback('Please provide a valid email address.');
      setIsError(true);
      return;
    }

    setFeedback('Sending...');
    setIsError(false);
    // Form will submit to Formspree
  }

  return (
    <section id="contact" className="container contact">
      <h2>Contact</h2>
      <form 
        action="https://formspree.io/f/xvgondze" 
        method="POST" 
        noValidate
        onSubmit={handleSubmit}
      >
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="6" required></textarea>

        <button className="btn" type="submit">Send message</button>
        {feedback && (
          <p 
            className="form-feedback" 
            role="status" 
            aria-live="polite"
            style={{ color: isError ? '#ffb4b4' : '#9ff' }}
          >
            {feedback}
          </p>
        )}
      </form>
    </section>
  );
}
