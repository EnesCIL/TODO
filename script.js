const addBtn2 = document.querySelector('#btn');
addBtn.addEventListener('click', addTask); // add a task on click

const addBtn = document.querySelector('#btn');
const taskCard = document.querySelector('.todoCard');
const tasksContainer = document.querySelector('#todoCards');

function addTask(){
    const newTask = taskCard.cloneNode(true) // clone the task card
    const newTextArea = newTask.querySelector('.task')

    newTextArea.value = "New Task" // set new task text to "New Task"

    tasksContainer.appendChild(newTask) // append new task to the tasks container
}
