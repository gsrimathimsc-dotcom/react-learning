// App.jsx
import AutoFocusForm from "./domRefs/AutoFocusForm";
import MeasureBox from "./domRefs/MeasureBox";
import FileUpload from "./domRefs/FileUpload";
import DrawingCanvas from "./domRefs/DrawingCanvas";
import ChatBox from "./domRefs/ChatBox";
import CopyCoupon from "./domRefs/CopyCoupon";

function App() {
  return (
    <div style={{ fontFamily: "Arial", padding: "20px", maxWidth: "750px", margin: "0 auto" }}>
      <h1>Tutorial 30 - DOM Elements with Refs</h1>

      <h2>1. Smart Form Focus</h2>
      <AutoFocusForm />

      <h2>2. Measure an Element</h2>
      <MeasureBox />

      <h2>3. Custom File Upload</h2>
      <FileUpload />

      <h2>4. Drawing Canvas</h2>
      <DrawingCanvas />

      <h2>5. Chat Auto-Scroll</h2>
      <ChatBox />

      <h2>6. Copy Coupon Code</h2>
      <CopyCoupon />
    </div>
  );
}

export default App;