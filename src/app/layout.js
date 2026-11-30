import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata = {
  title: "SP MILLS | Tamarind Seed Processing & Supply",
  description:
    "SP MILLS, Punganur, Andhra Pradesh — raw and white roasted tamarind seeds for bulk supply."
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
