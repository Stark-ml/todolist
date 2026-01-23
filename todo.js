const inputBox = document.getElementById("input-box"); //id for html code
const listContainer = document.getElementById("list-container");
const totalCount = document.getElementById("counter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || []; //get array of sotaged item

function addTask() {
  const value = inputBox.value.trim(); //delete all the space in the end and start
  if (value === "") {
    return "no value";
  }

  tasks.push(value); //push the value into array
  inputBox.value = "";
  saveData();
  renderTasks();
}

function renderTasks() {
  listContainer.innerHTML = ""; //delete all task in ul

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";

    const text = document.createElement("span");
    text.textContent = task;

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "✕";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.style.color = "red";
    deleteBtn.style.width = "20px";
    deleteBtn.style.height = "20px";
    deleteBtn.style.display = "inline-flex";
    deleteBtn.style.alignItems = "center";
    deleteBtn.style.justifyContent = "center";
    deleteBtn.style.border = "1px solid red";
    deleteBtn.style.borderRadius = "5px";
    deleteBtn.addEventListener("click", () => {
      deleteTask(index);
    });

    li.appendChild(text);
    li.appendChild(deleteBtn);
    listContainer.appendChild(li);
  });

  updateCount();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveData();
  renderTasks();
}

function saveData() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCount() {
  totalCount.textContent = tasks.length;
}
renderTasks();
