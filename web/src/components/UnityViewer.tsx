import React, { useEffect } from "react";

type UnityViewerProps = {
  src?: string; // path to unity-build/index.html
  width?: string | number;
  height?: string | number;
  onMessage?: (ev: MessageEvent) => void;
};

export default function UnityViewer({
  src = "/unity-build/index.html",
  width = "100%",
  height = 600,
  onMessage,
}: UnityViewerProps) {
  useEffect(() => {
    function handler(ev: MessageEvent) {
      onMessage?.(ev);
    }
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [onMessage]);

  return (
    <iframe
      src={src}
      style={{ width, height, border: "none" }}
      title="PoemBook Scene"
      allowFullScreen
    />
  );
}
