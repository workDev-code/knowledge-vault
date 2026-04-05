import "./globals.css";
import { MainNav } from "@/components/navigation/MainNav";

export const metadata = {
  title: "Knowledge Vault",
  description: "A personal knowledge management system built for long-term learning memory.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-textMain antialiased">
        <MainNav />
        {children}
      </body>
    </html>
  );
}
