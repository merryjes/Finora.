"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const supabase = createClient();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: name.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage(
      "Your account has been created! Please check your email and verify your address before signing in."
    );
  }

  return (
    <main className="signup-page">
      <section className="signup-card">
        <Link href="/" className="brand">finora.</Link>

        <div className="intro">
          <span className="eyebrow">GET STARTED</span>
          <h1>Create your account.</h1>
          <p>Start building a clearer picture of your finances.</p>
        </div>

        {message ? (
          <div className="success" role="status">
            <div className="success-icon">✓</div>
            <h2>Check your inbox</h2>
            <p>{message}</p>
            <p className="email">{email}</p>
            <Link href="/" className="back-link">Back to home</Link>
          </div>
        ) : (
          <form onSubmit={handleSignup}>
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              required
            />

            <label htmlFor="confirm-password">Confirm password</label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              placeholder="Enter your password again"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />

            {error && <p className="error" role="alert">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </button>

            <p className="terms">
              By continuing, you agree to use Finora responsibly.
            </p>
          </form>
        )}

        <div className="footer">
          Already have an account? <Link href="/login">Sign in</Link>
        </div>
      </section>

      <style jsx>{`
        .signup-page {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 40px 20px;
          background: #ffffff;
          color: #202923;
          font-family: Arial, sans-serif;
        }
        .signup-card { width: 100%; max-width: 420px; }
        .brand {
          color: #24563b;
          font-size: 30px;
          font-weight: 750;
          letter-spacing: -1.5px;
          text-decoration: none;
        }
        .intro { margin: 48px 0 30px; }
        .eyebrow {
          color: #66816f;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
        }
        h1 {
          margin: 12px 0 8px;
          font-size: 32px;
          letter-spacing: -1.2px;
        }
        .intro p, .success p { color: #738078; line-height: 1.6; }
        form { display: flex; flex-direction: column; }
        label {
          margin: 17px 0 8px;
          font-size: 13px;
          font-weight: 600;
        }
        input {
          width: 100%;
          box-sizing: border-box;
          padding: 14px;
          border: 1px solid #dce4de;
          border-radius: 9px;
          background: #fff;
          color: #202923;
          font-size: 14px;
          outline: none;
        }
        input:focus {
          border-color: #24563b;
          box-shadow: 0 0 0 3px #24563b18;
        }
        button {
          margin-top: 25px;
          padding: 15px;
          border: 0;
          border-radius: 9px;
          background: #24563b;
          color: white;
          font-size: 14px;
          font-weight: 650;
          cursor: pointer;
        }
        button:disabled { opacity: .65; cursor: wait; }
        .error {
          margin: 16px 0 0;
          color: #b42318;
          font-size: 13px;
          line-height: 1.5;
        }
        .terms {
          margin-top: 16px;
          color: #87928a;
          font-size: 11px;
          text-align: center;
        }
        .footer {
          margin-top: 28px;
          padding-top: 22px;
          border-top: 1px solid #edf0ed;
          color: #738078;
          font-size: 13px;
          text-align: center;
        }
        .footer a, .back-link {
          color: #24563b;
          font-weight: 650;
          text-decoration: none;
        }
        .success {
          padding: 25px;
          border: 1px solid #dce9df;
          border-radius: 12px;
          background: #f8fbf8;
        }
        .success-icon {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #e3efe6;
          color: #24563b;
          font-size: 22px;
        }
        .success h2 { margin-bottom: 8px; }
        .email { font-weight: 650; color: #202923 !important; }
        .back-link { display: inline-block; margin-top: 12px; }
      `}</style>
    </main>
  );
}
