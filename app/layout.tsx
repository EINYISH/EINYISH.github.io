import type { Metadata } from "next";
import "./globals.css";
import Headers from "@/components/Headers";

export const metadata: Metadata = {
  title: "Hoon's Dev Log",
  description: "Dev Log",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <Headers />
        {children}
      </body>
    </html>
  );
}
