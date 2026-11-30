import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata = {
  title: "Sri Satyanarayana Mill | Tamarind Seed Processing & Supply",
  description:
    "Sri Satyanarayana Mill, Punganur, Andhra Pradesh — raw and white roasted tamarind seeds for bulk supply."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
