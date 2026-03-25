import "./style.css";

export const metadata = {
  title: "Portfolio E5 Zakaria",
  description: "Portfolio BTS SIO option SLAM",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}