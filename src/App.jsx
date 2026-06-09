import React, { useEffect, useState } from 'react';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 7 || hour >= 21) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={isDark ? 'dark' : ''} style={{ minHeight: '100vh', margin: '-20px', padding: '20px' }}>
      
      {/* Кнопка зміни теми */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '10px 20px 0 20px' }}>
        <button id="theme-btn" onClick={toggleTheme}>
          Змінити тему
        </button>
      </div>

      {/* Головний синій банер */}
      <header style={{ 
        backgroundColor: '#0056b3', 
        color: 'white', 
        textAlign: 'center', 
        padding: '40px 20px',
        borderRadius: '10px',
        maxWidth: '900px',
        margin: '10px auto'
      }}>
        <h1 style={{ color: 'white', margin: '0 0 10px 0', fontSize: '36px' }}>Василець Вікторія</h1>
        <p style={{ margin: 0, fontSize: '18px', opacity: 0.9 }}>Системний адміністратор / Фахівець з кібербезпеки</p>
      </header>

      <main>
        {/* Контакти та посилання */}
        <section>
          <h2>Контактна інформація</h2>
          <p><strong>Телефон:</strong> +380 XX XXX XX XX</p>
          <p><strong>Email:</strong> vika.vasylets@example.com</p>
          <p><strong>Локація:</strong> м. Львів, Україна</p>
          <p>
            <strong>Профілі:</strong>{' '}
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a> |{' '}
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </section>

        {/* Секція: Освіта */}
        <section>
          <h2>Освіта</h2>
          <ul>
            <li>
              <strong>Профессиональный колледж информационных технологий</strong><br />
              Спеціальність: Комп'ютерна інженерія / Кібербезпека
            </li>
            <li>
              <strong>Сертифікація Prometheus:</strong> Курс «CS50: Introduction to Cybersecurity» (2026)
            </li>
          </ul>
        </section>

        {/* Секція: Досвід роботи */}
        <section>
          <h2>Досвід роботи</h2>
          <p><strong>Компанія:</strong> Інтернет-провайдер «Астра»</p>
          <p><strong>Посада:</strong> Системний адміністратор / Мережевий інженер</p>
          <ul>
            <li>Адміністрування, моніторинг та налаштування активного мережевого обладнання (Juniper, Fortinet, ZTE, Dell).</li>
            <li>Конфігурація VLAN, Smart Link, розгортання та налаштування OLT вузлів інфраструктури.</li>
            <li>Робота з системою моніторингу Zabbix для контролю стабільності мережі провайдера.</li>
            <li>Розробка та підтримка автоматизованих скриптів на Python для оптимізації внутрішніх процесів.</li>
          </ul>
        </section>

        {/* Секція: Відгуки роботодавців (Fetch API) */}
        <Reviews />

        {/* Секція: Системна інформація (Тепер теж у синьому прямокутнику) */}
        <Footer />
      </main>

      {/* Модальне вікно форми зворотного зв'язку */}
      <ContactForm />
    </div>
  );
}

export default App;
