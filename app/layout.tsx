import type { Metadata } from "next";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";

export const metadata: Metadata = {
  title: "Siomay Premium - Siomay Homemade Terbaik",
  description: "Siomay homemade premium dengan resep autentik keluarga. 100% daging asli, tanpa pengawet, dengan saus kacang rahasia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}
