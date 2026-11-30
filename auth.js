import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const loginBox = document.getElementById("loginBox");
const signupBox = document.getElementById("signupBox");
const message = document.getElementById("message");

const friendlyErrors = {
    "auth/email-already-in-use": "An account with this email already exists. Try signing in instead.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Password is too weak — use at least 6 characters.",
    "auth/user-not-found": "No account found for this email. Please create an account first.",
    "auth/wrong-password": "Incorrect password. Please try again.",
    "auth/invalid-credential": "Incorrect email or password. Please try again.",
    "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
    "auth/network-request-failed": "Network error. Check your connection and try again."
};

function showError(err) {
    message.textContent = friendlyErrors[err.code] || err.message || "Something went wrong. Please try again.";
    message.className = "auth-message error";
}

function clearMessage() {
    message.textContent = "";
    message.className = "auth-message";
}

function showLogin() {
    signupBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
    clearMessage();
}

function showSignup() {
    loginBox.classList.add("hidden");
    signupBox.classList.remove("hidden");
    clearMessage();
}

document.getElementById("showSignup").addEventListener("click", (e) => {
    e.preventDefault();
    showSignup();
});

document.getElementById("showLogin").addEventListener("click", (e) => {
    e.preventDefault();
    showLogin();
});

function setLoading(button, loading, label) {
    button.disabled = loading;
    button.innerHTML = loading ? "Please wait…" : `${label} <span>→</span>`;
}

// Customer registration
document.getElementById("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    clearMessage();

    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupPasswordConfirm").value;

    if (password !== confirm) {
        message.textContent = "Passwords do not match. Please try again.";
        message.className = "auth-message error";
        return;
    }

    const button = document.getElementById("signupSubmit");
    setLoading(button, true, "Creating account");

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        window.location.href = "index.html";
    } catch (error) {
        setLoading(button, false, "Create account");
        showError(error);
    }
});

// Customer login
document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    clearMessage();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const button = document.getElementById("loginSubmit");
    setLoading(button, true, "Signing in");

    try {
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = "index.html";
    } catch (error) {
        setLoading(button, false, "Sign in");
        showError(error);
    }
});

// Redirect already logged-in customers
onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.replace("index.html");
    }
});
