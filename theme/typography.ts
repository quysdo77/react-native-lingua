export const typography = {
  fonts: {
    regular: "Poppins-Regular",
    medium: "Poppins-Medium",
    semiBold: "Poppins-SemiBold",
    bold: "Poppins-Bold",
  },

  scale: {
    h1: {
      label: "Page / Screen Title",
      size: 32,
      font: "Poppins-Bold",
      lineHeight: 38,
    },
    h2: {
      label: "Section Title",
      size: 24,
      font: "Poppins-SemiBold",
      lineHeight: 31,
    },
    h3: {
      label: "Card / Module Title",
      size: 20,
      font: "Poppins-SemiBold",
      lineHeight: 26,
    },
    h4: {
      label: "Subheading",
      size: 16,
      font: "Poppins-Medium",
      lineHeight: 22,
    },
    bodyLarge: {
      label: "Important content",
      size: 16,
      font: "Poppins-Regular",
      lineHeight: 26,
    },
    bodyMedium: {
      label: "Body text",
      size: 14,
      font: "Poppins-Regular",
      lineHeight: 22,
    },
    bodySmall: {
      label: "Supporting text",
      size: 13,
      font: "Poppins-Regular",
      lineHeight: 21,
    },
    caption: {
      label: "Labels, meta text",
      size: 11,
      font: "Poppins-Regular",
      lineHeight: 15,
    },
  },
} as const;

export type Typography = typeof typography;
