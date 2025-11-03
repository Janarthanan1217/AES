import React, { useState } from 'react';
import { decryptAES } from '../utils/aes';

const Decryption = ({ cipherText, expandedKeys }) => {
  const [decrypted, setDecrypted] = useState('');
  const [steps, setSteps] = useState([]);

  const handleDecrypt = () => {
    if (!cipherText) { alert('No cipher available. Encrypt something first.'); return; }
    if (!expandedKeys || expandedKeys.length===0) { alert('No expanded key available.'); return; }
    const result = decryptAES(cipherText, expandedKeys[0]);
    setDecrypted(result.plainText);
    setSteps(result.roundSteps);
  };

  return (
    <div className="content-card">
      <h2>🔓 Decryption</h2>
      <p className="small-muted">Cipher from the Encryption page:</p>
      <div style={{wordBreak:'break-all'}}><code>{cipherText || '—'}</code></div>
      <div className="button-row" style={{marginTop:12}}>
        <button className="button success" onClick={handleDecrypt}>Decrypt</button>
      </div>

      {decrypted && (
        <div className="result-box">
          <h4>Decrypted plaintext</h4>
          <div>{decrypted}</div>
        </div>
      )}

      {steps.length>0 && (
        <div className="steps">
          <h4>Decryption Steps</h4>
          <ol>
            {steps.map((s,i) => <li key={i}><code>{s}</code></li>)}
          </ol>
        </div>
      )}
    </div>
  );
};

export default Decryption;
