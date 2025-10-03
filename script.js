const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const newlist = document.getElementById("todo-list");
const addNewTask = document.getElementById("addNewTask");
const addBtn = document.getElementById("addBtn");
const lists = document.getElementsByClassName("list") 
const rightBox = document.getElementById("right")
const leftBox = document.getElementById("left")

// -------------------- Main Add Function --------------------
addBtn.addEventListener("click", function () {
  if (inputBox.value.trim() === "") {
    alert("You must write something!");
  } else {
    const li = document.createElement("li");
    li.innerHTML = inputBox.value;
    li.setAttribute("draggable", "true");
    // delete btn
    const span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    listContainer.appendChild(li);
    inputBox.value = "";
    saveData();

  }
});


// -------------------- Add New Task in Right Side --------------------
addNewTask.addEventListener("click", function () {
  // Replace button with input
  const newinput = document.createElement("input");
  newinput.type = "text";
  newinput.id = "newinput-box";
  newinput.placeholder = "Type and press Enter...";
  addNewTask.replaceWith(newinput);

  newinput.focus();

  // On Enter → create li, restore button
  newinput.addEventListener("keypress", function (e) {
    if (e.key === "Enter" && newinput.value.trim() !== "") {
      const li = document.createElement("li")
       li.innerHTML = newinput.value;
li.setAttribute("draggable", "true"); 
    // delete btn
    const span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    newlist.appendChild(li);
    inputBox.value = "";
    saveData();

      newinput.replaceWith(addNewTask); // restore button
      storeData();
    }
  });
});

// -------------------- Toggle + Delete --------------------
[newlist, listContainer].forEach((list) => {
  list.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveAll();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveAll();
    }
  });
});

// -------------------- Drag & Drop --------------------
let draggedItem = null;

document.addEventListener("dragstart", function (e) {
  if (e.target.tagName === "LI") {
    draggedItem = e.target;
    setTimeout(() => (e.target.style.display = "none"), 0);
  }
});

document.addEventListener("dragend", function (e) {
  if (draggedItem) {
    draggedItem.style.display = "block";
    draggedItem = null;
  }
});

document.querySelectorAll("ul").forEach((ul) => {
  ul.addEventListener("dragover", function (e) {
    e.preventDefault();
  });

  ul.addEventListener("drop", function (e) {
    if (draggedItem) {
      ul.appendChild(draggedItem);
      saveAll();
    }
  });
});


// for(let list of lists){
//     list.addEventListener("dragstart",function(e){
//         // when the dragging start it will targeet the element and store it in to varaiable  
//         let selected =e.target
//          rightBox.addEventListener("dragover", function(e){
//             // when the element is drop it will prevent(rokta) the value
//             e.preventDefault()
//          })
//          rightBox.addEventListener("drop",function(e){
//             rightBox.appendChild(selected)
//             // after the drop is over it will null the value so next value will be dragable
//             selected=null
        
//          })
//         leftBox.addEventListener("dragover", function(e){
//             // when the element is drop it will prevent(rokta) the value
//             e.preventDefault()
//          })
//         leftBox.addEventListener("drop",function(e){
//         if(selected){
//              leftBox.appendChild(selected)
//             // after the drop is over it will null the value so next value will be dragable
//             selected=null
//         }
//          })
//     })
// }

// -------------------- Local Storage --------------------
function saveData() {
  localStorage.setItem("listContainer", listContainer.innerHTML);
  
}
function storeData() {
  localStorage.setItem("newlist", newlist.innerHTML);
}
function saveAll() {
  saveData();
  storeData();
}
function showTask() {
  listContainer.innerHTML = localStorage.getItem("listContainer");
  newlist.innerHTML = localStorage.getItem("newlist");
}
showTask();
