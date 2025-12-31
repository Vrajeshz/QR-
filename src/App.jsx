import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./App.css";

function App() {
  const [inputText, setInputText] = useState("");
  const [qrText, setQrText] = useState("");

  function generateQR() {
    if (!inputText.trim()) return;
    setQrText(inputText);
  }

    return (
    <div className="app">
      <h1>QR Code Generator</h1>

      <input
        type="text"
        placeholder="Enter text or link"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <button onClick={generateQR}>Generate QR</button>

      {qrText && (
        <div className="qr-box">
          <QRCodeCanvas value={qrText} size={200} />
        </div>
      )}
    </div>
  );
}

export default App;
