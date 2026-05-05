import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type VisualStyle = "corporate" | "aurora";

interface StyleContextValue {
  style: VisualStyle;
  setStyle: (s: VisualStyle) => void;
  chartColors: {
    brand1: string;
    brand2: string;
    green: string;
    purple: string;
    pink: string;
  };
}

const palette = {
  corporate: {
    brand1: "#E26B3D",
    brand2: "#0F1B3D",
    green: "#2d9a6b",
    purple: "#7c5cbf",
    pink: "#c45c8a",
  },
  aurora: {
    brand1: "#a855f7",
    brand2: "#06b6d4",
    green: "#34d399",
    purple: "#ec4899",
    pink: "#f472b6",
  },
};

const StyleContext = createContext<StyleContextValue>({
  style: "corporate",
  setStyle: () => null,
  chartColors: palette.corporate,
});

export function StyleProvider({ children }: { children: ReactNode }) {
  const [style, setStyleState] = useState<VisualStyle>(
    () => (localStorage.getItem("botjourney-style") as VisualStyle) || "corporate"
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (style === "aurora") {
      root.classList.add("aurora");
      root.classList.add("dark");
    } else {
      root.classList.remove("aurora");
    }
  }, [style]);

  const setStyle = (s: VisualStyle) => {
    localStorage.setItem("botjourney-style", s);
    setStyleState(s);
  };

  return (
    <StyleContext.Provider value={{ style, setStyle, chartColors: palette[style] }}>
      {children}
    </StyleContext.Provider>
  );
}

export const useStyle = () => useContext(StyleContext);
