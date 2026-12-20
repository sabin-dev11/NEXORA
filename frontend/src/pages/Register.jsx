
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Register = () => {
    const { register, loading } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (password.length < 8) {
            setError("Your password must contain at least 8 characters.");
            return;
        }

        try {
            await register(name, email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create your account. Please try again."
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
                        START SOMETHING GOOD
                    </span>

                    <h1>
                        Your goals deserve a <span>space.</span>
                    </h1>

                    <p>
                        Create your personal workspace and turn
                        everyday plans into meaningful progress.
                    </p>

                    <div className="showcase-points">
                        <div><CheckCircle2 size={19} /> Create your own task lists</div>
                        <div><CheckCircle2 size={19} /> Keep track of deadlines</div>
                        <div><CheckCircle2 size={19} /> Celebrate completed goals</div>
                    </div>
                </div>

                <p className="showcase-footer">
                    Your next chapter starts with one small step.
                </p>
            </section>

            <section className="auth-panel">
                <div className="auth-form-wrap">
                    <div className="mobile-brand brand">
                        <span className="brand-symbol">N</span>
                        NEXORA
                    </div>

                    <span className="eyebrow">GET STARTED</span>

                    <h2>Create your account.</h2>

                    <p className="auth-subtitle">
                        Set up your workspace in just a moment.
                    </p>

                    {error && (
                        <div className="alert-error" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <label htmlFor="name">
                            Full name
                        </label>

                        <input
                            id="name"
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoComplete="name"
                            required
                        />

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
                            placeholder="At least 8 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />

                        <button
                            className="primary-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Create account"}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>

                    <p className="auth-bottom">
                        Already have an account?{" "}
                        <Link to="/login">Sign in</Link>
                    </p>
                </div>
            </section>
        </main>
    );
};

export default Register;
