"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";

const FRIENDLY_ERRORS = {
  "auth/email-already-in-use":
    "An account with this email already exists. Try signing in instead.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/weak-password":
    "Password is too weak — use at least 6 characters.",
  "auth/user-not-found":
    "No account found for this email. Please create an account first.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/invalid-credential": "Incorrect email or password. Please try again.",
  "auth/too-many-requests":
    "Too many attempts. Please wait a moment and try again.",
  "auth/network-request-failed":
    "Network error. Check your connection and try again."
};

export default function LoginPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/account");
    }
  }, [authLoading, user, router]);

  function switchMode(nextMode) {
    setMode(nextMode);
    setMessage({ text: "", type: "" });
  }

  function showError(err) {
    setMessage({
      text:
        FRIENDLY_ERRORS[err?.code] ||
        err?.message ||
        "Something went wrong. Please try again.",
      type: "error"
    });
  }

  async function handleLogin(event) {
    event.preventDefault();
    setMessage({ text: "", type: "" });

    const auth = getFirebaseAuth();
    if (!auth) return;

    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/account");
    } catch (error) {
      showError(error);
      setSubmitting(false);
    }
  }

  async function handleSignup(event) {
    event.preventDefault();
    setMessage({ text: "", type: "" });

    if (password !== confirmPassword) {
      setMessage({
        text: "Passwords do not match. Please try again.",
        type: "error"
      });
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) return;

    setSubmitting(true);
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const trimmedName = fullName.trim();
      if (trimmedName) {
        await updateProfile(credential.user, { displayName: trimmedName });
      }
      router.replace("/account");
    } catch (error) {
      showError(error);
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-body">
      <div className="auth-shell">
        <Link className="brand brand-light auth-brand" href="/" aria-label="Sri Satyanarayana Mill home">
          <span className="brand-mark">SSM</span>
          <span className="brand-name">
            SRI SATYANARAYANA <b>MILL</b>
            <small>TAMARIND SEED PROCESSING &amp; SUPPLY</small>
          </span>
        </Link>

        <div className="auth-card">
          <div className="section-kicker auth-kicker">CUSTOMER ACCOUNT</div>
          <h1 className="auth-title">
            Welcome to <em>Sri Satyanarayana Mill</em>
          </h1>
          <p className="auth-sub">
            Sign in to manage your enquiries, or create an account to get started.
          </p>

          {mode === "login" ? (
            <div>
              <form onSubmit={handleLogin} className="auth-form" noValidate>
                <label className="auth-field">
                  <span>Email address</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label className="auth-field">
                  <span>Password</span>
                  <input
                    type="password"
                    placeholder="Your password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </label>
                <button
                  type="submit"
                  className="button button-gold auth-submit"
                  disabled={submitting}
                >
                  {submitting ? "Please wait…" : <>Sign in <span>→</span></>}
                </button>
              </form>
              <p className="auth-switch">
                New customer?{" "}
                <button type="button" onClick={() => switchMode("signup")}>
                  Create an account
                </button>
              </p>
            </div>
          ) : (
            <div>
              <form onSubmit={handleSignup} className="auth-form" noValidate>
                <label className="auth-field">
                  <span>Full name</span>
                  <input
                    type="text"
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </label>
                <label className="auth-field">
                  <span>Email address</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label className="auth-field">
                  <span>Password</span>
                  <input
                    type="password"
                    placeholder="Minimum 6 characters"
                    autoComplete="new-password"
                    minLength={6}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </label>
                <label className="auth-field">
                  <span>Confirm password</span>
                  <input
                    type="password"
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    minLength={6}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </label>
                <button
                  type="submit"
                  className="button button-gold auth-submit"
                  disabled={submitting}
                >
                  {submitting ? "Please wait…" : <>Create account <span>→</span></>}
                </button>
              </form>
              <p className="auth-switch">
                Already have an account?{" "}
                <button type="button" onClick={() => switchMode("login")}>
                  Sign in
                </button>
              </p>
            </div>
          )}

          <p
            className={`auth-message ${message.type}`.trim()}
            role="alert"
          >
            {message.text}
          </p>
          <Link className="auth-back" href="/">
            ← Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
