'use client';

import { useState } from 'react';

// Name, email and message only. No phone field and no SMS checkbox.
// Front-end only: nothing is sent anywhere.
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-card p-8 text-center" role="status">
        <h2 className="text-2xl font-bold mb-3">Message received</h2>
        <p className="text-base lh-body" style={{ color: '#0f172a' }}>
          Thanks, {formData.name}. We&apos;ve received your message.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
      <h2 className="text-xl font-bold">Send a message</h2>

      <div>
        <label htmlFor="name" className="field-label">Name</label>
        <input type="text" id="name" name="name" required autoComplete="name"
          value={formData.name} onChange={handleChange} className="field-input" />
      </div>

      <div>
        <label htmlFor="email" className="field-label">Email</label>
        <input type="email" id="email" name="email" required autoComplete="email"
          value={formData.email} onChange={handleChange} className="field-input" />
      </div>

      <div>
        <label htmlFor="message" className="field-label">Message</label>
        <textarea id="message" name="message" required rows={5}
          value={formData.message} onChange={handleChange} className="field-input" style={{ resize: 'none' }} />
      </div>

      <button type="submit" className="btn-primary w-full py-4 text-base">Send message</button>
    </form>
  );
}
