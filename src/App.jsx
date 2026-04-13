import { useState } from 'react'
import CryptoJS from 'crypto-js'
import './App.css'

function App() {
  const [inputText, setInputText] = useState('')
  const [cipheredText, setCipheredText] = useState('')
  const [decipheredText, setDecipheredText] = useState('')

  const SECRET_KEY = '12345678'

  const handleCipher = () => {
    if (inputText.trim()) {
      const encrypted = CryptoJS.AES.encrypt(inputText, SECRET_KEY).toString()
      const bytes = CryptoJS.AES.decrypt(encrypted, SECRET_KEY)
      const decrypted = bytes.toString(CryptoJS.enc.Utf8)
      
      setCipheredText(encrypted)
      setDecipheredText(decrypted)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Encryption Tool</h1>
        <p className="subtitle">Encrypt and decrypt your text securely</p>

        <div className="input-section">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text to encrypt..."
            className="input-field"
          />
          <button onClick={handleCipher} className="btn btn-primary">
            Encrypt
          </button>
        </div>

        {cipheredText && (
          <div className="results">
            <div className="result-box">
              <h3>Encrypted Text</h3>
              <p className="result-text">{cipheredText}</p>
            </div>

            {decipheredText && (
              <div className="result-box decrypted">
                <h3>Decrypted Text</h3>
                <p className="result-text">{decipheredText}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
