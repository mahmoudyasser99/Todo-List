let input = document.getElementById('input');
let btn = document.getElementById('btn');
let tasks_list = document.querySelector('.tasks-list')


function AddTask(){
    let task = input.value;
    if(task === ''){
        alert("You must add a value")
    }else{
        let li = document.createElement("li");
        let span = document.createElement("span");
        tasks_list.appendChild(li);
        li.innerHTML = task;
        span.innerHTML = "&times;"
        li.appendChild(span);
        input.value = ''
    }
    saveTasks()
}
btn.addEventListener('click', AddTask)

tasks_list.addEventListener("click", function(e){
 if(e.target.tagName === "LI"){
    e.target.classList.toggle("checked");
    saveTasks()
 }else if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveTasks()
 }
    
});

input.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        AddTask()
    }
});

function saveTasks(){
    localStorage.setItem("task", tasks_list.innerHTML)
};


function loadTasks(){
    tasks_list.innerHTML = localStorage.getItem("task")
}
loadTasks();