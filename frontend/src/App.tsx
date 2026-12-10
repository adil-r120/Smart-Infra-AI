import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import LoginPage from "./pages/LoginPage";
import "./App.css";

class AppErrorBoundary extends React.Component<
    { children: React.ReactNode },
    { error: Error | null }
> {
    constructor(props: { children: React.ReactNode }) {
        super(props);
        this.state = { error: null };
    }

    static getDerivedStateFromError(error: Error) {
        return { error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        console.error("[APP ERROR BOUNDARY]", error, info);
    }

    render() {
        if (this.state.error) {
            return (
                <div style={{
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    height: "100vh", padding: 24, textAlign: "center",
                    background: "var(--bg-body, #0f172a)", color: "var(--text-main, #f8fafc)",
                    fontFamily: "'Plus Jakarta Sans', sans-serif", gap: 12
                }}>
                    <h2 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 800 }}>Something went wrong</h2>
                    <p style={{ margin: 0, maxWidth: 460, fontSize: "0.85rem", color: "var(--text-muted, #94a3b8)" }}>
                        {this.state.error.message}
                    </p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        style={{
                            marginTop: 8, padding: "9px 18px", borderRadius: 10, border: "none",
                            background: "var(--primary, #38bdf8)", color: "#0f172a",
                            fontWeight: 700, cursor: "pointer"
                        }}
                    >
                        Reload Page
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

const App: React.FC = () => {
    return (
        <AppErrorBoundary>
            <AuthProvider>
                <Router>
                    <div className="app-shell">
                        <div className="app-container">
                            <Routes>
                                <Route path="/login" element={<LoginPage />} />
                                <Route element={<ProtectedRoute />}>
                                    <Route path="/dashboard" element={<Dashboard />} />
                                </Route>
                                {/* Redirect root to dashboard (ProtectedRoute handles redirect to /login if needed) */}
                                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                                <Route path="*" element={<Navigate to="/dashboard" replace />} />
                            </Routes>
                        </div>
                    </div>

                    <style>{`
                        .app-shell {
                            display: flex;
                            flex-direction: column;
                            height: 100vh;
                        }

                        .app-container {
                            flex: 1;
                            overflow: hidden;
                            position: relative;
                        }
                    `}</style>
                </Router>
            </AuthProvider>
        </AppErrorBoundary>
    );
};

export default App;
