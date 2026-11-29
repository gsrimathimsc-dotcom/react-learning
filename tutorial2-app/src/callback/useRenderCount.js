// useRenderCount.js
// A custom hook that shows how many times a component has rendered.
// It writes straight to a <span> through a ref, so counting causes no extra renders.
import { useEffect, useRef } from "react";

export function useRenderCount() {
  const count = useRef(0);
  const labelRef = useRef(null);

  useEffect(() => {
    count.current += 1;
    if (labelRef.current) labelRef.current.textContent = count.current;
  });

  return labelRef; // attach this to a <span ref={...}>
}
