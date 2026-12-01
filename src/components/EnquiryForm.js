"use client";

import { useEffect, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirestoreDb } from "@/lib/firebase";
import { useAuth } from "./AuthProvider";

const PRODUCT_OPTIONS = [
  "Raw tamarind seeds",
  "White roasted tamarind seeds (White Pappu)",
  "Both products"
];

export function EnquiryForm({ initialProduct = "Raw tamarind seeds" }) {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(
    PRODUCT_OPTIONS.includes(initialProduct) ? initialProduct : PRODUCT_OPTIONS[0]
  );
  const [quantity, setQuantity] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [note, setNote] = useState({
    text: "Your enquiry is sent directly to the Sri Satyanarayana Mill team.",
    type: "default"
  });

  useEffect(() => {
    if (PRODUCT_OPTIONS.includes(initialProduct)) {
      setProduct(initialProduct);
    }
  }, [initialProduct]);

  useEffect(() => {
    if (!user) return;
    setName((prev) => prev || user.displayName || "");
    setEmail((prev) => prev || user.email || "");
  }, [user]);

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedQuantity = quantity.trim();

    if (!trimmedName || !trimmedPhone) {
      setNote({
        text: "Please enter your name and phone number.",
        type: "error"
      });
      return;
    }

    const db = getFirestoreDb();
    if (!db) {
      setNote({
        text: "Database is initializing. Please try again in a moment.",
        type: "error"
      });
      return;
    }

    setSubmitting(true);
    setNote({ text: "Sending your enquiry…", type: "default" });

    try {
      await addDoc(collection(db, "enquiries"), {
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail || null,
        product,
        quantity: trimmedQuantity || null,
        customerUid: user ? user.uid : null,
        customerEmail: user ? user.email : trimmedEmail || null,
        status: "new",
        createdAt: serverTimestamp()
      });

      setPhone("");
      setQuantity("");
      if (!user) {
        setName("");
        setEmail("");
      }

      setNote({
        text: `Thank you, ${trimmedName}. Your enquiry has been received — the Sri Satyanarayana Mill team will contact you soon.`,
        type: "success"
      });
    } catch (err) {
      console.error("Enquiry submit failed:", err);
      setNote({
        text: "Could not send the enquiry right now. Please try again or reach us on WhatsApp.",
        type: "error"
      });
    } finally {
      setSubmitting(false);
    }
  }

  const noteClass =
    note.type === "error"
      ? "form-note form-error"
      : note.type === "success"
        ? "form-note form-success"
        : "form-note";

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input
          name="name"
          required
          placeholder="Enter your name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        Phone number
        <input
          name="phone"
          required
          type="tel"
          placeholder="Enter your phone number"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </label>

      <label>
        Email (optional)
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      <label>
        Product
        <select
          name="product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        >
          {PRODUCT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label>
        Required quantity
        <textarea
          name="quantity"
          rows={3}
          placeholder="For example: 1,000 kg or 2,000 kg"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </label>

      <button className="button button-gold" type="submit" disabled={submitting}>
        {submitting ? "Sending…" : <>Send enquiry <span>↗</span></>}
      </button>

      <p className={noteClass}>{note.text}</p>
    </form>
  );
}
