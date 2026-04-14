 // firebase-config.js
 const firebaseConfig = {
   apiKey: "YOUR_KEY",
   authDomain: "YOUR_DOMAIN",
   projectId: "YOUR_ID",
 };

 firebase.initializeApp(firebaseConfig);
 const auth = firebase.auth();
 const db = firebase.firestore();

 function signUp(email, password) {
  auth.createUserWithEmailAndPassword(email, password)
     .then(user => console.log("User created:", user))
     .catch(err => console.error(err));
 }