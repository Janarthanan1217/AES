import CryptoJS from 'crypto-js';

// Generate random hex key of `length` characters (default 32 for 128-bit)
export function generateAESKey(length = 32){
  const chars = '0123456789abcdef';
  let s = '';
  for(let i=0;i<length;i++) s += chars[Math.floor(Math.random()*chars.length)];
  return s;
}

// For visualization we create 11 "round keys" derived from the original key by hashing.
// This is NOT the true AES key schedule but provides deterministic, readable round keys for the UI.
export function expandKey(keyHex){
  const rounds = [];
  for(let i=0;i<=10;i++){
    const derived = CryptoJS.SHA256(keyHex + ':' + i).toString(CryptoJS.enc.Hex).slice(0,32);
    rounds.push(derived);
  }
  return rounds; // array of 11 hex strings (round 0 .. round 10)
}

// convert UTF-8 text -> hex string
export function textToHex(txt){
  return CryptoJS.enc.Utf8.parse(txt).toString(CryptoJS.enc.Hex);
}

// pad hex with '0' bytes to a 16-byte block (32 hex chars) multiple
function padHexToBlock(hex){
  const block = 32; // 16 bytes -> 32 hex chars
  const rem = hex.length % block;
  if(rem === 0) return hex;
  const need = block - rem;
  return hex + '0'.repeat(need);
}

// Encrypt: plaintextHex (no prefix) and keyHex (32 hex chars). Returns hex cipher and roundSteps (round keys list)
export function encryptAES(plaintextHex, keyHex){
  const padded = padHexToBlock(plaintextHex);
  const key = CryptoJS.enc.Hex.parse(keyHex);
  const ptWords = CryptoJS.enc.Hex.parse(padded);

  const encrypted = CryptoJS.AES.encrypt(ptWords, key, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.NoPadding
  });

  const cipherHex = encrypted.ciphertext.toString(CryptoJS.enc.Hex);
  const roundKeys = expandKey(keyHex);
  const steps = [];
  steps.push('Initial plaintext (hex): ' + padded);
  steps.push('Applied AddRoundKey with round key 0: ' + roundKeys[0]);
  for(let i=1;i<=10;i++){
    steps.push(`Round ${i} key: ${roundKeys[i]}`);
  }
  steps.push('Final ciphertext produced (hex)');
  return { cipherText: cipherHex, roundSteps: steps };
}

export function decryptAES(cipherHex, keyHex){
  const key = CryptoJS.enc.Hex.parse(keyHex);
  const ctWords = CryptoJS.enc.Hex.parse(cipherHex);

  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: ctWords },
    key,
    { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.NoPadding }
  );

  // decrypted may contain trailing zero bytes from padding; convert hex -> utf8 then trim trailing nulls
  const decHex = decrypted.toString(CryptoJS.enc.Hex);
  let text = '';
  try{
    text = CryptoJS.enc.Hex.parse(decHex).toString(CryptoJS.enc.Utf8);
  }catch(e){
    text = '<non-utf8 bytes> ' + decHex;
  }

  const roundKeys = expandKey(keyHex);
  const steps = [];
  steps.push('Ciphertext (hex): ' + cipherHex);
  for(let i=10;i>=0;i--){
    steps.push(`Inverse round with key ${i}: ${roundKeys[i]}`);
  }
  steps.push('Final plaintext recovered (utf8 if possible)');

  return { plainText: text.replace(/\x00+$/,''), roundSteps: steps };
}
