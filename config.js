// config.js
// Firebase + Cloudinary কনফিগ — অন্য সব JS ফাইলে এখান থেকে import করবেন
// ব্যবহার: import { auth, db, CLOUDINARY_UPLOAD_URL, CLOUDINARY_UPLOAD_PRESET } from "./config.js";

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-database.js";

// ---------------- Firebase ----------------
const firebaseConfig = {
  apiKey: "AIzaSyDGIVcJLieXaxYwOpLLt5A9CwttF0GQzAI",
  authDomain: "vers-fe30a.firebaseapp.com",
  databaseURL: "https://vers-fe30a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "vers-fe30a",
  storageBucket: "vers-fe30a.firebasestorage.app",
  messagingSenderId: "56765833106",
  appId: "1:56765833106:web:2b4bb51e904ba1d8262b4b",
  measurementId: "G-DCB633V1MG",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);

// ---------------- Cloudinary ----------------
export const CLOUDINARY_CLOUD_NAME = "oklb0hx0";
export const CLOUDINARY_UPLOAD_PRESET = "insight_upload";

// resource_type "auto" ব্যবহার করা হয়েছে — ছবি, ভিডিও, অডিও তিনটাই
// এই একই এন্ডপয়েন্টে আপলোড করা যাবে, Cloudinary নিজেই টাইপ ডিটেক্ট করে নেবে
export const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`;
