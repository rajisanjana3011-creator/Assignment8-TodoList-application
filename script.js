let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveTasks(){
     localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){
    let input = document.getElementById("taskInput");
    let text = input.ariaValueMax.trim();
    if (text === "") return;
    tasks.push({ text, completed : false});
    input.value = "";
    saveTasks();
    displayTasks();
}

function displayTasks(){
    let list = document.getElementById("taskList");
    list.innerHTML = "";
    let filteredTasks = tasks.filter(task =>{
        if (filter === "completed") return task.completed;
        if (filter ==="panding") return !task.completed;
        return true;
    });
    filteredTasks.forEach((task, index) =>{
        let li = document.createElement("li");
        if (task.completed)li.classList.add("completed");
        li.innerHTML = `
          <span onclick = "toggleTask(${task})">${task.text}</span>
          <button class="delete-btn" onclick="deleteTask(${index})">X</button> `;
         list.appendChild(li);  

    });
}

function toggleTask(index){
     tasks[index].completed = !tasks[index].completed;
     saveTasks();
     displayTasks();
}
function deleteTask(index){
    task.splice(index, 1);
    saveTasks();
    displayTasks();
}
function filterTask(type){
    filter = type;
    displayTasks();
}
displayTasks();