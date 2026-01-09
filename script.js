// Paste Firebase config here
const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_FIREBASE_PROJECT.firebaseapp.com",
  projectId: "YOUR_FIREBASE_PROJECT",
  storageBucket: "YOUR_FIREBASE_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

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
