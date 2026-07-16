// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZ9X6AgRLW9Tv5Hw0S3a9teWY7yqgyrGo",
  authDomain: "authproject-9fc86.firebaseapp.com",
  projectId: "authproject-9fc86",
  storageBucket: "authproject-9fc86.firebasestorage.app",
  messagingSenderId: "116456538561",
  appId: "1:116456538561:web:6521a4b280c59283dbaf40",
  measurementId: "G-F5BZQ24N0J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);

let btn = document.querySelector("#submitbtn");

btn.addEventListener("click", (e) => {
  e.preventDefault();

  let email = document.querySelector("#email").value;
  let password = document.querySelector("#pass").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
    
      alert("User Registered Successfully");
      window.location.href='index.html'
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;

      alert(errorMessage);
      console.log(errorCode);
    });
});