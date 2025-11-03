import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import KeyGeneration from './components/KeyGeneration';
import Encryption from './components/Encryption';
import Decryption from './components/Decryption';

function App(){
  const [expandedKeys, setExpandedKeys] = useState([]); // array of round keys (hex)
  const [cipherText, setCipherText] = useState('');

  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main>
          <Routes>
            <Route path="/" element={<KeyGeneration setExpandedKeys={setExpandedKeys} />} />
            <Route path="/encrypt" element={<Encryption expandedKeys={expandedKeys} setCipherText={setCipherText} />} />
            <Route path="/decrypt" element={<Decryption cipherText={cipherText} expandedKeys={expandedKeys} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
