import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const config = window.SP_MILLS_CONFIG || {};

// ---------- Mobile navigation ----------
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

// ---------- Account state in nav ----------
const accountLink = document.getElementById('accountLink');
const logoutBtn = document.getElementById('logoutBtn');

onAuthStateChanged(auth, (user) => {
  if (user) {
    accountLink.textContent = 'My Account';
    accountLink.href = '#contact';
    logoutBtn.classList.remove('hidden');
  } else {
    accountLink.textContent = 'Customer Login';
    accountLink.href = 'login.html';
    logoutBtn.classList.add('hidden');
  }
});

logoutBtn.addEventListener('click', async () => {
  try {
    await signOut(auth);
  } catch (err) {
    console.error('Logout failed:', err);
  }
});

// ---------- WhatsApp contact ----------
if (config.whatsappNumber) {
  const line = document.getElementById('whatsappLine');
  const num = document.getElementById('whatsappNumber');
  if (line && num) {
    num.textContent = '+' + config.whatsappNumber;
    line.hidden = false;
    const wa = document.createElement('a');
    wa.className = 'text-link';
    wa.href = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappMessage || '')}`;
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.textContent = 'Chat on WhatsApp ↗';
    line.appendChild(wa);
  }
}

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Enquiry form → Firestore ----------
const form = document.getElementById('enquiryForm');
const submitBtn = document.getElementById('enquirySubmit');
const formNote = document.getElementById('formNote');

function setFormState(loading, text, isError) {
  submitBtn.disabled = loading;
  submitBtn.innerHTML = loading ? 'Sending…' : 'Send enquiry <span>↗</span>';
  formNote.textContent = text;
  formNote.classList.toggle('form-error', !!isError);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const email = String(data.get('email') || '').trim();
  const product = String(data.get('product') || '').trim();
  const quantity = String(data.get('quantity') || '').trim();

  if (!name || !phone) {
    setFormState(false, 'Please enter your name and phone number.', true);
    return;
  }

  const user = auth.currentUser;

  setFormState(true, 'Sending your enquiry…');

  try {
    await addDoc(collection(db, 'enquiries'), {
      name,
      phone,
      email: email || null,
      product,
      quantity: quantity || null,
      customerUid: user ? user.uid : null,
      customerEmail: user ? user.email : (email || null),
      status: 'new',
      createdAt: serverTimestamp()
    });

    form.reset();
    setFormState(false, `Thank you, ${name}. Your enquiry has been received — the SP MILLS team will contact you soon.`, false);
  } catch (err) {
    console.error('Enquiry submit failed:', err);
    setFormState(false, 'Could not send the enquiry right now. Please try again or reach us on WhatsApp.', true);
  }
});
