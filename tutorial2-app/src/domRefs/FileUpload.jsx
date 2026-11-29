import { useRef, useState } from "react";

function FileUpload() {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");

  function openFilePicker() {
    fileInputRef.current.click();
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name + " (" + Math.round(file.size / 1024) + " KB)");
    setPreview(URL.createObjectURL(file));
  }

  function removeFile() {
    setPreview(null);
    setFileName("");
    fileInputRef.current.value = "";
  }

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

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
