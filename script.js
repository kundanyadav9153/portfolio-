let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter="all"){

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(filter === "active") return !task.completed;
        if(filter === "completed") return task.completed;

        return true;
    });

    filteredTasks.forEach((task,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>

            <div>
                <button onclick="toggleTask(${index})">✓</button>
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

document.getElementById("addBtn").addEventListener("click",()=>{

    const text = taskInput.value.trim();

    if(text==="") return;

    tasks.push({
        text:text,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value="";
});

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function editTask(index){

    const updated =
    prompt("Edit Task",tasks[index].text);

    if(updated){

        tasks[index].text = updated;

        saveTasks();
        renderTasks();
    }
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}

function filterTasks(type){

    renderTasks(type);
}

renderTasks();