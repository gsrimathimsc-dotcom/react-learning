import { useEffect, useRef } from "react";

export function useRenderCount() {
  const count = useRef(0);
  const labelRef = useRef(null);

  useEffect(() => {
    count.current += 1;
    if (labelRef.current) labelRef.current.textContent = count.current;
  });

  return labelRef;
}
