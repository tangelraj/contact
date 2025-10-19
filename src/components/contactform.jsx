import React, { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate(values) {
    const e = {};
    if (!values.name.trim()) e.name = 'Name is required.';
    if (!values.email.trim()) e.email = 'Email is required.';
    else if (!emailRegex.test(values.email)) e.email = 'Please enter a valid email.';
    if (!values.message.trim()) e.message = 'Message is required.';
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Live-validate single field
    setErrors(prev => {
      const next = { ...prev };
      if (name === 'email') {
        if (!value.trim()) next.email = 'Email is required.';
        else if (!emailRegex.test(value)) next.email = 'Please enter a valid email.';
        else delete next.email;
      } else if (name === 'name') {
        if (!value.trim()) next.name = 'Name is required.';
        else delete next.name;
      } else if (name === 'message') {
        if (!value.trim()) next.message = 'Message is required.';
        else delete next.message;
      }
      return next;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    try {
      setStatus('submitting');
      // Simulate async submission
      await new Promise(r => setTimeout(r, 700));
      // In a real app you'd POST `form` to an API here.
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('idle');
      // Attach a generic error - in real apps, show server message
      setErrors({ submit: 'Submission failed. Please try again.' });
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white/80 dark:bg-slate-900/70 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-2 text-slate-800 dark:text-slate-100">Contact us</h2>
      <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">We&apos;d love to hear from you. Send a message and we&apos;ll get back soon.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-slate-800 dark:border-slate-700 ${errors.name ? 'border-red-400' : 'border-slate-300'}`}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-slate-800 dark:border-slate-700 ${errors.email ? 'border-red-400' : 'border-slate-300'}`}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-slate-800 dark:border-slate-700 ${errors.message ? 'border-red-400' : 'border-slate-300'}`}
            aria-invalid={errors.message ? 'true' : 'false'}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && <p id="message-error" className="mt-1 text-sm text-red-600">{errors.message}</p>}
        </div>

        {errors.submit && <p className="text-sm text-red-600 mb-3">{errors.submit}</p>}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-60"
          >
            {status === 'submitting' ? 'Sending...' : 'Send message'}
          </button>

          <button
            type="button"
            onClick={() => { setForm({ name: '', email: '', message: '' }); setErrors({}); setStatus('idle'); }}
            className="px-3 py-2 border rounded-md text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200"
          >
            Clear
          </button>
        </div>

        {status === 'success' && <SuccessToast onClose={() => setStatus('idle')} />}
      </form>
    </div>
  );
}

function SuccessToast({ onClose }) {
  // auto-hide after 4s
  React.useEffect(() => {
    const id = setTimeout(onClose, 4000);
    return () => clearTimeout(id);
  }, [onClose]);

  return (
    <div className="fixed right-4 bottom-6 z-50">
      <div className="max-w-sm w-full bg-white dark:bg-slate-800 border rounded-lg shadow-lg ring-1 ring-slate-900/5 p-3 flex gap-3 items-start">
        <div className="flex-shrink-0">
          <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Message sent</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Thanks — your message was sent successfully.</p>
        </div>
        <div className="ml-3 flex items-start">
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700 dark:text-slate-300" aria-label="Dismiss notification">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
