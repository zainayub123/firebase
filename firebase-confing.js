// Firebase config
var firebaseConfig = {
  apiKey: "AIzaSyB5rp4ma8LKKNhND_wc93ZbE2pzb5zl3Zc",
  authDomain: "mini-ecommerce-d51b3.firebaseapp.com",
  databaseURL: "https://mini-ecommerce-d51b3-default-rtdb.firebaseio.com",
  projectId: "mini-ecommerce-d51b3",
  storageBucket: "mini-ecommerce-d51b3.appspot.com",
  messagingSenderId: "650817796731",
  appId: "1:650817796731:web:49b9173613beffe6db80de"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Global database reference
var db = firebase.database();