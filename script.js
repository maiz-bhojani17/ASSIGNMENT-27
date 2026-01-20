let input = document.getElementById("todoInput");
let list = document.getElementById("todoList");

// todos get karo ya empty array
let todos = JSON.parse(localStorage.getItem("todo")) || [];

// page load par show
show();

// ENTER key support
input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        todo_app();
    }
});


// ADD todo
function todo_app() {
    if(input.value == "") {
        alert("Please Enter Task!");
        return;
    }

    todos.unshift(input.value);          // array me add
    localStorage.setItem("todo", JSON.stringify(todos));  // save localStorage
    input.value = "";                  // input clear
    show();                            // screen update
}

// SHOW todos
function show() {
    list.innerHTML = "";               // list clear

    for(let i = 0; i < todos.length; i++){
        list.innerHTML += `<li>
            ${todos[i]}
            <button class="my-1" onclick="edit(${i})">Edit</button>
            <button class="my-2" onclick="del(${i})">Delete</button>
        </li>`;
    }
}

// DELETE todo
function del(i){
    todos.splice(i,1);                 // remove
    localStorage.setItem("todo", JSON.stringify(todos));
    show();
}

// EDIT todo
function edit(i){
    let newText = prompt("Edit task", todos[i]);
    if(newText == "" || newText == null) return;

    todos[i] = newText;
    localStorage.setItem("todo", JSON.stringify(todos));
    show();
}

// ===== Background Images (bahar) =====
let images = [
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",   // laptop workspace
        "https://images.unsplash.com/photo-1492724441997-5dc865305da7",  // sky + clouds
  "https://images.unsplash.com/photo-1503264116251-35a269479413",  // soft blue sky
//   "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
//   "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
//   "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
//   "https://images.unsplash.com/photo-1519681393784-d120267933ba",
//   "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
//   "https://images.unsplash.com/photo-1526772662000-3f88f10405ff",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
//   "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
//   "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
];

let index = 0;

function changeBackground(){
  document.body.style.backgroundImage = `url(${images[index]})`;
  index = (index + 1) % images.length;
}

changeBackground();
setInterval(changeBackground, 5000); // 5 sec
