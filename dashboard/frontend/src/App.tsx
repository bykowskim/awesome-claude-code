import { Dashboard } from "./components/Dashboard";

const styles: Record<string, React.CSSProperties> = {
  app: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    maxWidth: 1200,
    margin: "0 auto",
    padding: "24px 16px",
    color: "#1a1a2e",
    background: "#f8f9fc",
    minHeight: "100vh",
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 700,
    margin: 0,
  },
  subtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
  },
};

export default function App() {
  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.title}>Surgeon Productivity Dashboard</h1>
        <p style={styles.subtitle}>
          Internal admin dashboard — aggregate metrics only, no PHI
        </p>
      </header>
      <Dashboard />
    </div>
  );
}
