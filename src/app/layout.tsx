import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Blog CMS",
  description: "Blog CMS Admin Panel integrated with Golang Blog API & MongoDB",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, -apple-system, sans-serif",
          maxWidth: "760px",
          margin: "0 auto",
          padding: "2rem 1rem",
          lineHeight: 1.6,
          color: "#0f172a",
        }}
      >
        {children}
      </body>
    </html>
  );
}
