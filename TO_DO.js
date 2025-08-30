function addTask(){
  var task=document.querySelector("#tx").value.trim();
  if(task===""){
    alert("please enter a task");
    return;
  }
  // check duplicate task
  let allTasks=document.querySelectorAll("#newList li");
  for(let li of allTasks){
    let existingTask=li.firstChild.textContent.trim();
    if(existingTask.toLowerCase() === task.toLowerCase()){
      alert("Task already exists!");
      document.querySelector("#tx").value="";
      return;
    }
  }
  let li=document.createElement("li");
  li.innerHTML=`
  ${task}
  <div>
    <button class="get" onclick="getTask(this)">Get</button>
    <button class="edit" onclick="editTask(this)">Edit</button>
    <button class="mark" onclick="markTask(this)">Mark Read</button>
    <button class="delete" onclick="deleteTask(this)">✖️</button>
  </div>
  `;
  document.querySelector("#newList").appendChild(li);
  document.querySelector("#tx").value="";
  }
  function getTask(btn){
  let li=btn.parentElement.parentElement;
  let text=li.firstChild.textContent.trim();
  alert(text);
  }

function editTask(btn){
  let li=btn.parentElement.parentElement;
  let currentText=li.firstChild.textContent.trim();
  let newText=prompt("Edit Task:",currentText);
  if(newText!== null && newText.trim() !==""){
    li.firstChild.textContent=newText+" ";
    }
}

function markTask(btn){
  let li=btn.parentElement.parentElement;
  li.classList.toggle("done");
  }

function deleteTask(btn){
  btn.parentElement.parentElement.remove();
  }