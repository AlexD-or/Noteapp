 const notesContainer = document.querySelector(".notes-container")
 const createBtn = document.querySelector(".btn");
 let notes = document.querySelectorAll(".input-box");

  function showNotes(){
    notesContainer.innerHTML = localStorage.getItem("notes")
  }
 showNotes();

 function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML)
 }
 createBtn.addEventListener("click", ()=>{
     let inputBox = document.createElement("p");
     let img = document.createElement("img");
     inputBox.className = "input-box";
     inputBox.setAttribute("contenteditable", "true");
    img.src ="images/icons8-delete-30.png";
    notesContainer.appendChild(inputBox).appendChild(img);
 })

 notesContainer.addEventListener("click", function(e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove();
        updateStorage();
    }
    else if(e.target.tagName === "p"){
        notes = document.querySelectorAll(".input-box")
        notes.forEach(nt => {
            nt.onekeyup = function(){
                updateStorage();
            }
        })
    }
 })
 document.addEventListener("keydown", event => {
    if(event.key === "Enter"){
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
 })





// const notesContainer = document.querySelector(".notes-container");
// const createBtn = document.querySelector(".btn");

// createBtn.addEventListener("click", () => {
//     let inputBox = document.createElement("p");
//     let img = document.createElement("img");

//     inputBox.className = "input-box";
//     inputBox.setAttribute("contenteditable", "true");

//     img.src = "images/icons8-delete-30.png";

//     // Create a wrapper div (optional, cleaner structure)
//     let note = document.createElement("div");
//     note.className = "note";

//     note.appendChild(inputBox);
//     note.appendChild(img);

//     notesContainer.appendChild(note);
// });