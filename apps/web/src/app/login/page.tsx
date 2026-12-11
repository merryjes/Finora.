"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <Link href="/" className="brand">finora.</Link>

        <div className="intro">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Good to have you back.</h1>
          <p>Sign in to continue managing your finances.</p>
        </div>

        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error" role="alert">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="footer">
          Don't have an account? <Link href="/signup">Create account</Link>
        </div>
      </section>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 40px 20px;
          background: #fff;
          color: #202923;
          font-family: Arial, sans-serif;
        }
        .login-card { width: 100%; max-width: 420px; }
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
        .intro p { color: #738078; line-height: 1.6; }
        form { display: flex; flex-direction: column; }
        label {
          margin: 17px 0 8px;
          font-size: 13px;
          font-weight: 600;
        }
        input {
          box-sizing: border-box;
          width: 100%;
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
        }
        .footer {
          margin-top: 28px;
          padding-top: 22px;
          border-top: 1px solid #edf0ed;
          color: #738078;
          font-size: 13px;
          text-align: center;
        }
        .footer a {
          color: #24563b;
          font-weight: 650;
          text-decoration: none;
        }
      `}</style>
    </main>
  );
}
