
export const metadata = {
  title: "AI-Routing System",
  description: "An AI system that routes queries to appropriate tools."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
