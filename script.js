/* 1. To-Do List App
The To-Do List App is a simple project that allows users to manage their daily tasks by adding, marking, and deleting them.
Requirements:
•	- Display an input field to type a new task.
•	- Provide an 'Add' button to insert the task into the list.
•	- Show the list of tasks dynamically on the page.
•	- Allow the user to delete tasks from the list.
*/ 

let form=document.getElementById("studentForm");
let taskname=document.getElementById("taskname");
let tasktime=document.getElementById("tasktime");
let studenttable=document.getElementById("studentList")
const clearBtn = document.querySelector(".clear-btn");
let div=document.getElementById("itemsadded");
let newbtn=document.getElementById("newitem")
let tasks= JSON.parse(localStorage.getItem("tasks"))||[];
function rendertasks(){
    studenttable.innerHTML="";
    tasks.forEach((task ,index)=>{
 studenttable.innerHTML+=`

 <tr> <td>${task.name}</td>
 <td>${task.time}</td> <td>   
 <button class="btn btn-danger btn-sm" onclick="deletetasks(${index})">    
      <i class="fa fa-trash"></i> </button> </td>   
  <td style="text-decoration: ${task.completed ? 'line-through' : 'none'};">
  <button onclick="toggleTask(${index})" class="btn btn-success btn-sm">
         ${task.completed ? 'Unmark' : 'Mark'}
        </button>
          
        </tr>`;
      
    });
 
 
}
form.addEventListener("submit" ,addtask)
function addtask(e){
e.preventDefault();
if(taskname.value=="" || tasktime.value==""){
    alert("please fill both fields")
}
else{
    let newtask=
        {name:taskname.value,
         time:tasktime.value,
         
        };
    tasks.push(newtask);
    localStorage.setItem("tasks" ,JSON.stringify(tasks));
    rendertasks();
    taskname.value="";
    tasktime.value="";
     div.innerHTML=`<h1>item is added successfully</h1>`
}}
function deletetasks(index)
{
tasks.splice(index,1);
localStorage.setItem("tasks" ,JSON.stringify(tasks) );
rendertasks();
}
function clearalltasks(){
    tasks=[];
localStorage.removeItem("tasks")
rendertasks();
}
clearBtn.addEventListener("click", clearalltasks)
rendertasks();
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  rendertasks();
}
