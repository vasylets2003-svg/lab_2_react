import React, { useEffect, useState } from 'react';

function Footer() {
  const [browser, setBrowser] = useState('');
  const [platform, setPlatform] = useState('');

  useEffect(() => {
    localStorage.setItem("browser", navigator.userAgent);
    localStorage.setItem("platform", navigator.platform);

    setBrowser(localStorage.getItem("browser"));
    setPlatform(localStorage.getItem("platform"));
  }, []);

  return (
    <footer style={{ 
      backgroundColor: '#0056b3', 
      color: 'white', 
      textAlign: 'center', 
      padding: '30px 20px',
      borderRadius: '10px',
      maxWidth: '900px',
      margin: '20px auto',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: 'white', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '10px', marginBottom: '15px' }}>
        Системна інформація
      </h2>
      <div id="system-info" style={{ lineHeight: '1.8', fontSize: '15px', fontFamily: 'monospace' }}>
        <strong>Браузер:</strong> {browser}<br />
        <strong>ОС:</strong> {platform}
      </div>
    </footer>
  );
}

export default Footer;
