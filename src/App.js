import React, { useState, useEffect } from 'react';

function App() {
  const [masterPassword, setMasterPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [entries, setEntries] = useState([]);
  const [site, setSite] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async () => {
    const success = await window.electronAPI.checkMasterPassword(masterPassword);
    if (success) {
      setAuthenticated(true);
      loadEntries();
      setMessage('');
    } else {
      setMessage('Hatalı şifre!');
    }
  };

  const setNewMasterPassword = async () => {
    if (!masterPassword) {
      setMessage('Şifre boş olamaz.');
      return;
    }
    await window.electronAPI.setMasterPassword(masterPassword);
    setAuthenticated(true);
    loadEntries();
    setMessage('Yeni şifre ayarlandı.');
  };

  const loadEntries = async () => {
    const data = await window.electronAPI.loadEntries();
    setEntries(data);
  };

  const saveEntries = async (newEntries) => {
    await window.electronAPI.saveEntries(newEntries);
    setEntries(newEntries);
  };

  const addEntry = () => {
    if (!site || !username || !password) {
      setMessage('Tüm alanları doldurun.');
      return;
    }
    const newEntries = [...entries, { site, username, password }];
    saveEntries(newEntries);
    setSite('');
    setUsername('');
    setPassword('');
    setMessage('Kayıt eklendi.');
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      {!authenticated ? (
        <>
          <h2>Master Şifre</h2>
          <input
            type="password"
            value={masterPassword}
            onChange={(e) => setMasterPassword(e.target.value)}
            placeholder="Master şifre"
          />
          <div style={{ marginTop: 10 }}>
            <button onClick={handleLogin}>Giriş</button>
            <button onClick={setNewMasterPassword} style={{ marginLeft: 10 }}>
              Yeni Şifre Ayarla
            </button>
          </div>
          {message && <p style={{ color: 'red' }}>{message}</p>}
        </>
      ) : (
        <>
          <h2>Şifre Kasası</h2>
          <div>
            <input
              placeholder="Site"
              value={site}
              onChange={(e) => setSite(e.target.value)}
              style={{ marginRight: 10 }}
            />
            <input
              placeholder="Kullanıcı Adı"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ marginRight: 10 }}
            />
            <input
              placeholder="Şifre"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={addEntry} style={{ marginLeft: 10 }}>
              Ekle
            </button>
          </div>
          <ul style={{ marginTop: 20 }}>
            {entries.map((entry, index) => (
              <li key={index}>
                <strong>{entry.site}</strong> | {entry.username} | {entry.password}
              </li>
            ))}
          </ul>
          {message && <p>{message}</p>}
        </>
      )}
    </div>
  );
}

export default App;
