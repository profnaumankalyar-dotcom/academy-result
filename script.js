// Paste Firebase config here
// Firebase config
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCmsT5fT-JeqfIxZ8y-yOQo44Wrzguxs8c",
  authDomain: "academy-results-6ae24.firebaseapp.com",
  projectId: "academy-results-6ae24",
  storageBucket: "academy-results-6ae24.firebasestorage.app",
  messagingSenderId: "557175338692",
  appId: "1:557175338692:web:ca0191d4eec1058a7b3b91",
  measurementId: "G-PXFKDV761B"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();



// Admin: Add Result
function addResult(){
  let roll = document.getElementById("roll").value.trim();
  let name = document.getElementById("name").value.trim();
  let cls = document.getElementById("class").value.trim();
  let marks = document.getElementById("marks").value.trim();

  if(!roll || !name || !cls || !marks){
    document.getElementById("msg").innerText = "❌ Fill all fields";
    return;
  }

  db.collection("students").doc(roll).set({
    roll, name, class: cls, marks
  }).then(()=>{
    document.getElementById("msg").innerText = "✅ Result Added Successfully";
    document.getElementById("roll").value="";
    document.getElementById("name").value="";
    document.getElementById("class").value="";
    document.getElementById("marks").value="";
  }).catch(err=>{
    document.getElementById("msg").innerText = err.message;
  });
}

// Student: Check Result
function checkResult(){
  let roll = document.getElementById("roll").value.trim();
  let resultDiv = document.getElementById("result");

  db.collection("students").doc(roll).get().then(doc=>{
    if(doc.exists){
      let s = doc.data();
      resultDiv.innerHTML = `Name: ${s.name}<br>Class: ${s.class}<br>Marks: ${s.marks}`;
    } else {
      resultDiv.innerText = "❌ Roll Number Not Found";
    }
  }).catch(err=>{
    resultDiv.innerText = err.message;
  });
}
