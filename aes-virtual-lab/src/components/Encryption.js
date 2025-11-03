import React, { useState } from 'react';
import { textToHex, encryptAES } from '../utils/aes';
import { useNavigate } from 'react-router-dom';

const Encryption = ({ expandedKeys, setCipherText }) => {
  const [plaintext, setPlaintext] = useState('');
  const [cipher, setCipher] = useState('');
  const [steps, setSteps] = useState([]);
  const nav = useNavigate();

  const handleEncrypt = () => {
    if (!expandedKeys || expandedKeys.length === 0) {
      alert('Please generate and expand a key first (Key Generation page).');
      return;
    }
    const hexPlain = textToHex(plaintext);
    const result = encryptAES(hexPlain, expandedKeys[0]); // pass original key hex (first item is derived from original)
    setCipher(result.cipherText);
    setCipherText(result.cipherText);
    setSteps(result.roundSteps);
  };

  return (
    <div className="content-card">
      <h2>🔒 Encryption</h2>
      <p className="small-muted">Expanded key (round 10 shown below).</p>
      {expandedKeys && expandedKeys.length>0 ? (
        <div className="small-muted">Round 10 key: <code>{expandedKeys[10]}</code></div>
      ) : (
        <div className="small-muted">No expanded key available. Generate one first.</div>
      )}

      <textarea rows={3} placeholder="Enter plaintext..." value={plaintext} onChange={e => setPlaintext(e.target.value)} />
      <div className="button-row">
        <button className="button primary" onClick={handleEncrypt}>Encrypt</button>
        <button className="button" onClick={() => nav('/decrypt')}>Go to Decrypt</button>
      </div>

      {cipher && (
        <div className="result-box">
          <h4>Cipher Text (hex)</h4>
          <code style={{wordBreak:'break-all'}}>{cipher}</code>
        </div>
      )}

      {steps.length>0 && (
        <div className="steps">
          <h4>Encryption Steps / Round Keys</h4>
          <ol>
            {steps.map((s,i) => <li key={i}><code>{s}</code></li>)}
          </ol>
        </div>
      )}
    </div>
  );
};

export default Encryption;
