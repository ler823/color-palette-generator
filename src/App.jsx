import { useState, useEffect } from "react";
import ColorCard from "./ColorCard.jsx";
import "./App.css";

const chars = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
];

function App() {
  const [colors, setColors] = useState([
    { color: "ff0000", locked: false },
    { color: "00ff00", locked: false },
    { color: "0000ff", locked: false },
    { color: "ffff00", locked: false },
    { color: "00ffff", locked: false },
  ]);

  const generateColors = () => {
    const newColors = [];
    for (let i = 0; i < 5; i++) {
      let newColor = "";
      for (let i = 0; i < 6; i++) {
        newColor += chars[Math.floor(Math.random() * 16)];
      }
      newColors.push({ color: newColor, locked: false });
    }
    setColors((prev) =>
      prev.map((c, i) =>
        c.locked ? c : { color: newColors[i].color, locked: false },
      ),
    );
  };

  // Generate colors with space bar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        generateColors();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleLock = (index) => {
    setColors((prevColors) =>
      prevColors.map((c, i) => (i == index ? { ...c, locked: !c.locked } : c)),
    );
  };

  const updateColor = (index, newColor) => {
    setColors((prev) =>
      prev.map((c, i) => (i === index ? { ...c, color: newColor } : c)),
    );
  };

  return (
    <>
      <header>Color Palette Generator</header>
      <div className="cards">
        {colors.map(({ color, locked }, index) => (
          <ColorCard
            key={index}
            color={color}
            locked={locked}
            onToggleLock={() => toggleLock(index)}
            onColorChange={(newColor) => updateColor(index, newColor)}
          />
        ))}
      </div>

      <footer>
        <button className="generate-btn" onClick={generateColors}>
          Generate
        </button>
      </footer>
    </>
  );
}

export default App;
