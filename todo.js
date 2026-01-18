const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
  if (inputBox.value === "") {
    console.log("you must write a task");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
    li.style.gap = "10px"

    let span = document.createElement("span");
    span.innerHTML = "✕";
       span.style.cursor = "pointer"
      span.style.width = "20px";
span.style.height = "20px";
span.style.display = "inline-flex";
span.style.alignItems = "center";
span.style.justifyContent = "center";
span.style.border = "1px solid red";
span.style.borderRadius = "5px";
span.style.color = "red"
    li.appendChild(span);
    updateCount()
    saveData();
  }
  inputBox.value = "";
}

listContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData()
    updateCount()
  }
});
function saveData() {
  localStorage.setItem("tasks", listContainer.innerHTML);
}
function showData() {
  listContainer.innerHTML = localStorage.getItem("tasks");
}

const totalCount = document.getElementById("counter");

function updateCount() {
  const tasks = listContainer.querySelectorAll("li");
  totalCount.innerText = tasks.length;
}
showData();
updateCount();
