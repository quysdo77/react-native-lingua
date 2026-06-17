export const colors = {
  primary: {
    DEFAULT: "#6C4EF5",
    deep: "#5B3BF6",
    blue: "#4D88FF",
    green: "#21C168",
  },
  semantic: {
    success: "#21C168",
    warning: "#FFCB00",
    streak: "#FF8A00",
    error: "#FF4D4F",
    info: "#4D88FF",
  },
  neutral: {
    foreground: "#001328",
    muted: "#6B7280",
    border: "#E5E7EB",
    surface: "#F6F7FB",
    background: "#FFFFFF",
  },
} as const;

export type Colors = typeof colors;
