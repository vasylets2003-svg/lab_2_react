import React, { useEffect, useState } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Твій таймер на 1 хвилину (60000 мс)
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Якщо таймер ще не пройшов, або вікно закрили — нічого не рендеримо
  if (!isOpen) return null;

  return (
    <div id="modal" style={{ display: 'block' }}>
      <button 
        onClick={() => setIsOpen(false)} 
        style={{ float: 'right', cursor: 'pointer', background: 'none', border: 'none', fontSize: '16px' }}
      >
        ✕
      </button>

      {submitted ? (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <h4>Дякуємо!</h4>
          <p>Ваше повідомлення успішно надіслано.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h3>Зворотній зв'язок</h3>
          <input type="text" placeholder="Ваше ім'я" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Ваше повідомлення" required defaultValue={""} />
          <button type="submit" id="theme-btn" style={{ backgroundColor: '#0056b3', color: 'white', margin: '10px 0' }}>
            Відправити
          </button>
        </form>
      )}
    </div>
  );
}

export default ContactForm;
