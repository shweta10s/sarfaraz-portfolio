import "./globals.css";

export const metadata = {
  title: "Sarfaraz Alam, Social Media Manager",
  description: "Portfolio of Sarfaraz Alam, a social media manager.",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Sora:wght@400;600;800&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
