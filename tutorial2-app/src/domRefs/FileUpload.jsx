// FileUpload.jsx
import { useRef, useState } from "react";

function FileUpload() {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");

  function openFilePicker() {
    fileInputRef.current.click(); // clicks the HIDDEN input for us
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name + " (" + Math.round(file.size / 1024) + " KB)");
    setPreview(URL.createObjectURL(file)); // a temporary link to show the image
  }

  function removeFile() {
    setPreview(null);
    setFileName("");
    fileInputRef.current.value = ""; // reset the input so the same file can be chosen again
  }

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      {/* The real input is hidden, because its default look is plain */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      {/* A custom-styled button */}
      <button
        onClick={openFilePicker}
        style={{
          backgroundColor: "#2e7d32",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        📷 Upload Toy Image
      </button>

      {fileName && (
        <div style={{ marginTop: "10px" }}>
          <p>
            {fileName} <button onClick={removeFile}>❌</button>
          </p>
          <img
            src={preview}
            alt="preview"
            style={{ maxWidth: "200px", borderRadius: "6px" }}
          />
        </div>
      )}
    </div>
  );
}

export default FileUpload;
