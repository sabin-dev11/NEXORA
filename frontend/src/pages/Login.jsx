
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to sign in. Please try again."
            );
        }
    };

    return (
        <main className="auth-layout">
            <section className="auth-showcase">
                <div className="brand">
                    <span className="brand-symbol">N</span>
                    NEXORA
                </div>

                <div className="showcase-content">
                    <span className="eyebrow">
                        YOUR SPACE. YOUR MOMENTUM.
                    </span>

                    <h1>
                        Make room for what <span>matters.</span>
                    </h1>

                    <p>
                        Bring your tasks, plans, and everyday priorities
                        together in one focused workspace.
                    </p>

                    <div className="showcase-points">
                        <div><CheckCircle2 size={19} /> Stay organized</div>
                        <div><CheckCircle2 size={19} /> Track your progress</div>
                        <div><CheckCircle2 size={19} /> Focus on your goals</div>
                    </div>
                </div>

                <p className="showcase-footer">
                    A little progress every day adds up.
                </p>
            </section>

            <section className="auth-panel">
                <div className="auth-form-wrap">
                    <div className="mobile-brand brand">
                        <span className="brand-symbol">N</span>
                        NEXORA
                    </div>

                    <span className="eyebrow">WELCOME BACK</span>

                    <h2>Sign in to your space.</h2>

                    <p className="auth-subtitle">
                        Pick up right where you left off.
                    </p>

                    {error && (
                        <div className="alert-error" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <label htmlFor="email">
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                        />

                        <button
                            className="primary-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign in"}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    <p className="auth-bottom">
                        New to NEXORA?{" "}
                        <Link to="/register">Create an account</Link>
                    </p>
                </div>
            </section>
        </main>
    );
};

export default Login;
