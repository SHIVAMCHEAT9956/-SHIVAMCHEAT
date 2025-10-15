// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAsyqBQ23dK5v-dfHrYyIOLQza6c4ANDDA",
  authDomain: "shivam-cheat-1121a.firebaseapp.com",
  databaseURL: "https://shivam-cheat-1121a-default-rtdb.firebaseio.com",
  projectId: "shivam-cheat-1121a",
  storageBucket: "shivam-cheat-1121a.firebasestorage.app",
  messagingSenderId: "79303143319",
  appId: "1:79303143319:web:4182eb3bc3fc1fa8431ed2",
  measurementId: "G-HPNJ7VT9K2"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };