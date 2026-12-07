import { useState } from "react";
export const GenerateQr = () => {
  const [img, setImg] = useState("/images/qrcode.png");
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState("");
  const [qrSize, setQrSize] = useState("150");

  async function generateQR() {
    setLoading(true);

    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
      setImg(url);
    } catch (error) {
      console.error("Error generating QR code", error);
    } finally {
      setLoading(false);
    }
  }
  async function downloadQR() {
  try {
    const response = await fetch(img);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "qrcode.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error("Error downloading QR code", error);
  }
}
  return (
    <div className="app-container">
      <h1>QR CODE GENERATOR</h1>
      {loading && <p>Please Wait .....</p>}
      {img && <img src={img} className="qr-code-image" alt="QR Code" />}

      <div className="input-row">
        <label htmlFor="datainput" className="input-label">
          Data for QR code:
        </label>
        <input
          type="text"
          id="datainput"
          placeholder="Enter Data for QR Code"
          value={qrData}
          onChange={(e) => setQrData(e.target.value)}
        />
      </div>
      <br />

      <div className="input-row">
        <label htmlFor="sizeinput" className="input-label">
          Image Size(e.g 150) :
        </label>
        <input
          type="text"
          id="sizeinput"
          placeholder="Enter Image Size"
          value={qrSize}
          onChange={(e) => setQrSize(e.target.value)}
        />
      </div>
      <br></br>

      <button className="generate-button"  disabled ={loading} onClick={generateQR}>
        Generate QR Code
      </button>
      <br></br>
      <button
        className="download-button"
        onClick={downloadQR}
      >
        Download QR Code
      </button>
      <p className="footer">
        Designed By{" "}
        <a href="https://github.com/gsrimathimsc-dotcom/react-learning/commits/main/">
          Srimathi
        </a>
      </p>
    </div>
  );
};