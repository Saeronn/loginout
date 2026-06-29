import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDrGG_qmI1l5nXfCDcfndYQV7o-wqof308",
  authDomain: "loginout-19bfc.firebaseapp.com",
  projectId: "loginout-19bfc",
  storageBucket: "loginout-19bfc.firebasestorage.app",
  messagingSenderId: "538624985994",
  appId: "1:538624985994:web:f9effe13972d5352229673",
  measurementId: "G-186T303DCZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);