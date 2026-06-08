// ============================================================
//  PASTE YOUR FIREBASE CONFIG HERE
//  Firebase Console → Project Settings → Your Apps → Config
// ============================================================
const firebaseConfig = {
  apiKey: "AIzaSyCu5ZIglO4RdKK8CxMMR4o0671f94SzQGA",
  authDomain: "quizz-gamer-50b1d.firebaseapp.com",
  databaseURL: "https://quizz-gamer-50b1d-default-rtdb.firebaseio.com",
  projectId: "quizz-gamer-50b1d",
  storageBucket: "quizz-gamer-50b1d.firebasestorage.app",
  messagingSenderId: "894793267265",
  appId: "1:894793267265:web:85cad1e4b925b4ad3c2ec0"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
