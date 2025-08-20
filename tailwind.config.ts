import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/{**,.client,.server}/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,ts,jsx,tsx,,css,scss}",
    "./layout/**/*.{js,ts,jsx,tsx,,css,scss}",
    "./modules/**/*.{js,ts,jsx,tsx,,css,scss}",
    "./config/**/*.{js,ts,jsx,tsx,mdx,css,scss}",
    "./components/**/*.{js,ts,jsx,tsx,mdx,css,scss}",
    "./utils/**/*.{js,ts,jsx,tsx,mdx,css,scss}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "text-gradient":
          "linear-gradient(90.98deg, #F25B44 30.54%, #FFE354 52.51%, #44F26A 68.34%)",
      },
      keyframes: {
        loadingSkeleton: {
          from: { opacity: "0.2" },
          to: { opacity: "1" },
        },
      },
      animation: {
        loadingSkeleton: "loadingSkeleton 1s ease infinite alternate",
        loadingSkeleton300: "loadingSkeleton 1s ease 300ms infinite alternate",
        loadingSkeleton600: "loadingSkeleton 1s ease 600ms infinite alternate",
        loadingSkeleton900: "loadingSkeleton 1s ease 900ms infinite alternate",
      },
      colors: {
        facebook: "#316FF6",
        twitter: "#0a0c0d",
        linkedin: "#87CEEB",
        youtube: "#FF0000",
        whatsapp: "#25D366",
        primary: "#FAEB50",
        "primary-rgba-10": "rgba(227, 132, 0, 0.1)",
        secondary: "#c12652",
        tertiary: "#27ae61",
        quaternary: "#0d99ff",
        dark: "#212529",
        "dark-50": "#292929",
        "dark-100": "#16181b",
        "dark-200": "#101214",
        "dark-300": "#0a0c0d",
        light: "#fff",
        "light-50": "#F0ECE9",
        "light-100": "#f2f2f2",
        purple: {
          "300": "#C55FE0",
          "500": "#9F1BC3",
        },
        pink: {
          "300": "#F84379",
          "500": "#EB2B5A",
        },
        orange: {
          "300": "#FFB031",
          "500": "#FF8F24",
        },
        green: {
          "300": "#17A35B",
        },
        grey: "#A6A6A6",
        "grey-50": "#B0B0B0",
        "grey-100": "#6D6D6D",
        "grey-200": "#3D3D3D",
        "grey-300": "#4F4F4F",
        blue: {
          "300": "#41A0FF",
        },
        red: {
          "300": "#C32B3D",
        },
      },
      screens: {
        xsm: "320px",
        sm: "640px",
        md: "768px",
        minmd: "992px",
        lg: "1024px",
        minxl: "1200px",
        xl: "1320px",
        exl: "1440px",
        xxl: "1568px",
        xxxl: "1680px",
        m2xl: { max: "1535px" },
        mxl: { max: "1279px" },
        mlg: { max: "1024px" },
        mmd: { max: "767px" },
        msm: { max: "639px" },
      },
      maxWidth: {
        "8xl": "90rem",
      },
      fontFamily: {
        outfit: ['"Outfit"', "sans-serif"],
        comfortaa: ['"Comfortaa"', "cursive"],
        sans: [
          '"Inter"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
    },
  },
  plugins: [],
} satisfies Config;
