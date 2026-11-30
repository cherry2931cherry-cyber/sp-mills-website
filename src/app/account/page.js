"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/components/AuthProvider";
import { getFirestoreDb } from "@/lib/firebase";

function formatTimestamp(ts) {
  if (!ts) return "Just submitted";
  const date = typeof ts.toDate === "function" ? ts.toDate() : new Date(ts);
  if (Number.isNaN(date.getTime())) return "Just submitted";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

export default function AccountPage() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const [enquiries, setEnquiries] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    async function loadEnquiries() {
      if (!user) return;
      const db = getFirestoreDb();
      if (!db) return;

      setFetching(true);
      setError("");
      try {
        const q = query(
          collection(db, "enquiries"),
          where("customerUid", "==", user.uid)
        );
        const snapshot = await getDocs(q);
        const rows = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        rows.sort((a, b) => {
          const aMs = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
          const bMs = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
          return bMs - aMs;
        });

        setEnquiries(rows);
      } catch (err) {
        console.error("Failed to fetch enquiries:", err);
        setError(
          "Could not load your enquiries right now. Please check Firestore permissions or try again later."
        );
      } finally {
        setFetching(false);
      }
    }

    if (user) {
      loadEnquiries();
    }
  }, [user]);

  if (authLoading || !user) {
    return (
      <>
        <Header />
        <main className="portal-section">
          <p>Checking your account…</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="section-kicker">CUSTOMER PORTAL</div>
        <h1>
          Welcome{user.displayName ? `, ${user.displayName}` : ""}
        </h1>
        <p>
          Review your account details and track bulk tamarind seed enquiries
          submitted to Sri Satyanarayana Mill.
        </p>
      </section>

      <main className="portal-section">
        <div className="portal-grid">
          <aside className="portal-card">
            <div className="section-kicker">ACCOUNT DETAILS</div>
            <h2>Profile</h2>
            <div className="enquiry-meta">
              {user.displayName && (
                <p>
                  <strong>Name:</strong> {user.displayName}
                </p>
              )}
              <p>
                <strong>Email:</strong> {user.email}
              </p>
            </div>
            <div style={{ display: "grid", gap: "12px", marginTop: "20px" }}>
              <Link className="button button-gold" href="/#contact">
                Submit new enquiry <span>↗</span>
              </Link>
              <button
                type="button"
                className="button button-dark"
                onClick={logout}
              >
                Sign out
              </button>
            </div>
          </aside>

          <section className="portal-card">
            <div className="section-kicker">ENQUIRY HISTORY</div>
            <h2>Your Enquiries</h2>

            {fetching ? (
              <p className="enquiry-meta">Loading your enquiries…</p>
            ) : error ? (
              <p className="form-note form-error">{error}</p>
            ) : enquiries.length === 0 ? (
              <div>
                <p className="enquiry-meta">
                  You have not submitted any enquiries while signed in yet.
                </p>
                <Link className="arrow-link" href="/#contact">
                  Send your first bulk enquiry <span>↗</span>
                </Link>
              </div>
            ) : (
              <div className="enquiry-list">
                {enquiries.map((item) => (
                  <article key={item.id} className="enquiry-item">
                    <div>
                      <h3>{item.product || "Tamarind seeds"}</h3>
                      <div className="enquiry-meta">
                        <div>Quantity: {item.quantity || "Not specified"}</div>
                        <div>Phone: {item.phone || "—"}</div>
                        <div>Submitted: {formatTimestamp(item.createdAt)}</div>
                      </div>
                    </div>
                    <span className="status-badge">
                      {item.status || "new"}
                    </span>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
