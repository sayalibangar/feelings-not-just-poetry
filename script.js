
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
getFirestore,
collection,
addDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDE86njfZGg6J3QWiAoa2VFfi62CaIFUq8",
    authDomain: "feelings-not-just-poetry.firebaseapp.com",
    projectId: "feelings-not-just-poetry",
    storageBucket: "feelings-not-just-poetry.firebasestorage.app",
    messagingSenderId: "128999262618",
    appId: "1:128999262618:web:767f3b44cba32e18095223"
  };

  // Initialize Firebase
 const app = initializeApp(firebaseConfig);

const db = getFirestore(app);


async function submitFeedback() {

    const feedback = document.getElementById("textarea").value.trim();

    if (feedback === "") {
        alert("Please write your feedback first 😊");
        return;
    }

    try {

        await addDoc(collection(db, "feedbacks"), {

            message: feedback,
            time: new Date()

        });

        document.getElementById("successPopup").classList.add("show");

setTimeout(()=>{

document.getElementById("successPopup").classList.remove("show");

},2000);

document.getElementById("textarea").value="";
    }

    catch(error){

        console.error(error);

        alert("Something went wrong.");

    }

}

window.submitFeedback = submitFeedback;
