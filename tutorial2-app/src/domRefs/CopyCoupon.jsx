import { useRef, useState } from "react";

function CopyCoupon() {
  const couponRef = useRef(null);
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    couponRef.current.select();
    await navigator.clipboard.writeText(couponRef.current.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      style={{
        border: "2px dashed #e65100",
        padding: "15px",
        margin: "10px 0",
        width: "300px",
        textAlign: "center",
      }}
    >
      <h3 style={{ margin: "0 0 10px" }}>🎁 Get 10% Off!</h3>
      <input
        ref={couponRef}
        value="TOY10"
        readOnly
        style={{
          fontSize: "20px",
          textAlign: "center",
          width: "120px",
          fontWeight: "bold",
        }}
      />{" "}
      <button onClick={copyCode}>{copied ? "✅ Copied!" : "📋 Copy"}</button>
    </div>
  );
}

export default CopyCoupon;
