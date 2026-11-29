import { useState, useEffect } from "react";

function OfferTimer() {
  const [secondsLeft, setSecondsLeft] = useState(30);

  useEffect(() => {
    if (secondsLeft === 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  return (
    <p
      style={{ color: secondsLeft <= 10 ? "red" : "green", fontWeight: "bold" }}
    >
      {secondsLeft > 0
        ? `⏰ Flash sale ends in ${secondsLeft}s`
        : "❌ Offer expired"}
    </p>
  );
}

function WindowSize() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    console.log("✅ Resize listener ADDED");

    return () => {
      window.removeEventListener("resize", handleResize);
      console.log("🧹 Resize listener REMOVED");
    };
  }, []);

  return (
    <p>
      📐 Window width: <b>{width}px</b> (
      {width < 600 ? "📱 Mobile" : width < 1000 ? "💻 Tablet" : "🖥 Desktop"})
    </p>
  );
}

function EffectCleanup() {
  const [showTimer, setShowTimer] = useState(true);
  const [showSize, setShowSize] = useState(true);

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <button onClick={() => setShowTimer((s) => !s)}>
        {showTimer ? "Hide" : "Show"} Timer
      </button>{" "}
      <button onClick={() => setShowSize((s) => !s)}>
        {showSize ? "Hide" : "Show"} Window Size
      </button>
      {showTimer && <OfferTimer />}
      {showSize && <WindowSize />}
      <small>
        Resize the browser window. Hide the window size to see the cleanup in
        the console.
      </small>
    </div>
  );
}

export default EffectCleanup;
