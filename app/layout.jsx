import "./globals.css";

export const metadata = {
  title: "M&E Portal",
  description: "Vercel-ready innovation portal for M&E tools and dashboards"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
