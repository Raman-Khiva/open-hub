import {initializeApp} from "firebase/app"
import {getAuth} from "firebase/auth"



const firebaseConfig = {
  apiKey: "AIzaSyBLLNvaHEv52jnj8k4DT9WfjiV1ckI2ADw",
  authDomain: "openhub-487ab.firebaseapp.com",
  projectId: "openhub-487ab",
  storageBucket: "openhub-487ab.firebasestorage.app",
  messagingSenderId: "909226243084",
  appId: "1:909226243084:web:dd4e3f7e72ff242c8c6a29",
  measurementId: "G-7S70L7SBQN"
};


//Initialze Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export default auth;
