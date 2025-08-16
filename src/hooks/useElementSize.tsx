import { useEffect, useState } from "react";

export function useElementSize<T extends HTMLElement = HTMLElement>(ref: React.RefObject<T | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!ref.current) return;
    const element = ref.current;
    function updateSize() {
      setSize({
        width: element.offsetWidth,
        height: element.offsetHeight,
      });
    }

    updateSize();
    const resizeObserver = new window.ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(element);
    return () => {
      resizeObserver.disconnect();
    };
  }, [ref]);

  return size;
}
