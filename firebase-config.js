const firebaseConfig = {
  apiKey: "AIzaSyD-ec1LP3M04-diwcNijQV2W4dbSecYwnw",
  authDomain: "prompt-wars-65644.firebaseapp.com",
  projectId: "prompt-wars-65644",
  storageBucket: "prompt-wars-65644.firebasestorage.app",
  messagingSenderId: "213086307782",
  appId: "1:213086307782:web:24890b15db501e72451ec7",
  measurementId: "G-Z4MN2FVJVF"
};


firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();