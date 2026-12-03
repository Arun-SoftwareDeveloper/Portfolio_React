import { useState, useRef, useEffect } from 'react';
import { CANDIDATE } from '../data/portfolioContent';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnqkdjer';

export function useContactForm() {
  const [copyStatus, setCopyStatus] = useState('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.links.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopyStatus('idle'), 2400);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Inquiry from ${formData.name.trim()}`,
        }),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        const data = await response.json().catch(() => null);
        setErrorMessage(
          data?.errors?.map((err) => err.message).join(', ') ||
            'Unable to send message right now. Please try emailing directly.'
        );
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error while sending. Please check your connection or email directly.');
      setStatus('error');
    }
  };

  const resetStatus = () => {
    setStatus('idle');
    setErrorMessage('');
  };

  return {
    copyStatus,
    formData,
    status,
    errorMessage,
    handleCopyEmail,
    handleChange,
    handleSubmit,
    resetStatus,
  };
}
