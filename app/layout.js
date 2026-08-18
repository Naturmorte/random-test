import "./globals.css";

export const metadata = {
  title: "Random Phrases",
  description: "Нескінченна стрічка випадкових фраз різними мовами",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
