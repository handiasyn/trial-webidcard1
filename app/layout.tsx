import "./globals.css";
import Sidebar from "./Sidebar"; // Client Component
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 relative">{children}</main>
      </body>
    </html>
  );
}