import { useEffect, useState } from "react";

const query = "(hover: hover) and (pointer: fine)";

export default function useIsDesktop() {
  // lazy initializer, function runs on first render only
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e) => setIsDesktop(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return isDesktop;
}
