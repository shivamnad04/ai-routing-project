import QueryForm from "./components/QueryForm.jsx";
export const metadata = {
  title: "AI Routing System",
};

export default function HomePage() {
  return (
    <main style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <h1>AI Routing System</h1>
      <p>Enter any natural-language question:</p>

      {/* Client Component */}
      <QueryForm />
    </main>
  );
}
