const addBtn = document.querySelector('#btn'); // le premier élément dans le document qui la id btn est retourné
addBtn.addEventListener('click',addTask); //add a task on click
const taskCard = document.querySelector('.todoCard');
const tasksContainer = document.querySelector('#todoCards');
const delBtn = document.querySelector('.delBtn'); // clone le task card
// delBtn.addEventListener('click', function(){ deleteTask(taskCard)});

var count = 1;


function addTask(){
    const newTask = taskCard.cloneNode(true) // clone the task card, va donc cloner entierement la task card avec enfant(true) et (false) sans enfant
    const newDelBtn = newTask.querySelector('.delBtn');
    const newTextArea = newTask.querySelector('.task')
    
    newTextArea.value = "New Task" // set new task text to "New Task",
    newDelBtn.addEventListener('click',function(){ //add delete event listener to new task
    deleteTask(newTask)}) //target the new task

    tasksContainer.appendChild(newTask) // append new task to the tasks , dans le parent todocard a la fin rajoute newtask
    uptadeCount();
}

function deleteTask(task){
    task.remove(); //va permettre de pouvoir supprimer(retirer)
    count--;
    document.getElementById("count").textContent = count;
}

function uptadeCount(){
    count++;
    document.getElementById("count").textContent = count;

}
