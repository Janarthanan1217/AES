import React, { useState } from 'react';
import { generateAESKey, expandKey } from '../utils/aes';
import { useNavigate } from 'react-router-dom';

const KeyGeneration = ({ setExpandedKeys }) => {
  const [key, setKey] = useState('');
  const [rounds, setRounds] = useState([]);
  const nav = useNavigate();

  const handleGenerate = () => {
    const k = generateAESKey(32);
    setKey(k);
  };

  const handleExpand = () => {
    if (!key || key.length !== 32) {
      alert('Please provide a 32-character hex key (128-bit).');
      return;
    }
    const r = expandKey(key);
    setRounds(r);
    setExpandedKeys(r);
  };

  return (
    <div className="content-card">
      <h2>🔑 Key Generation (128-bit hex)</h2>
      <p className="small-muted">Enter a 32-character hex key, or generate one.</p>
      <input type="text" placeholder="Enter AES Key (32 hex chars)" value={key} onChange={e => setKey(e.target.value)} />
      <div className="button-row">
        <button className="button primary" onClick={handleGenerate}>Generate Key</button>
        <button className="button secondary" onClick={handleExpand}>Expand Key</button>
        <button className="button" onClick={() => nav('/encrypt')}>Go to Encryption</button>
      </div>

      {rounds.length > 0 && (
        <div className="steps">
          <h4>Round Keys</h4>
          <ol>
            {rounds.map((rk, i) => <li key={i}><code>{rk}</code></li>)}
          </ol>
        </div>
      )}
    </div>
  );
};

export default KeyGeneration;
