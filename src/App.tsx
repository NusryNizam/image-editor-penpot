import { useEffect, useState } from "react";
import "./App.css";
import ImageEditor from "./components/ImageEditor";

function App() {
  const [imageData, setImageData] = useState<Uint8Array>();
  const [isSelecting, setIsSelecting] = useState(false);
  const [isAddingToCanvas, setIsAddingToCanvas] = useState(false);

  const [theme, setTheme] = useState(() => {
    const params = new URLSearchParams(
      window.location.hash.split("?")[1] ?? "",
    );

    return params.get("theme") ?? "light";
  });

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const message = event.data;

      if (!message || typeof message !== "object") return;

      switch (message.type) {
        case "theme":
          setTheme(message.content);
          break;

        case "changing-selection-start":
          setIsSelecting(true);
          break;

        case "changing-selection-end":
          setIsSelecting(false);
          break;

        case "selection":
          setIsSelecting(false);
          setImageData(message.data);
          break;

        case "image-success":
          setIsAddingToCanvas(false);
          break;
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div className="app" data-theme={theme}>
      <ImageEditor
        theme={theme}
        imageData={imageData}
        isLoading={isSelecting}
        isAddingToCanvas={isAddingToCanvas}
        setAddingToCanvas={setIsAddingToCanvas}
      />
    </div>
  );
}

export default App;
