import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Computer Learning Academy | Zero to Professional",
  description: "Hindi step-by-step interactive computer training.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="hi"><body>{children}</body></html>;
}
