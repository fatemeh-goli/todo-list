let todoListInput = document.getElementById("todo-list-input");
let todoListAddBtn = document.getElementById("todo-list-add-btn");
let todoListTask = document.getElementById("todo-list-task");
let todoListMessegeError = document.getElementById("todo-list-massege-error");

todoListAddBtn.addEventListener("click", function () {
  addList();
});
todoListInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addList();
  }
});
function addList() {
  if (todoListInput.value !== "") {
    let taskItem = document.createElement("li");
    let taskText = document.createElement("span");
    let buttonDelete = document.createElement("button");
    buttonDelete.addEventListener('click',function(){
     buttonDelete.parentElement.remove();
    })
    let imageDelete = document.createElement("img");
    todoListTask.append(taskItem);
    taskItem.append(taskText);
    taskItem.append(buttonDelete);
    buttonDelete.append(imageDelete);
    imageDelete.setAttribute('src',"./icons/trash.svg") 
    buttonDelete.setAttribute('class',"button-delete-icon")
    imageDelete.setAttribute('class','image-delete-icon')
    let inputValue = todoListInput.value;
    taskText.innerText = inputValue;
    todoListInput.value = "";
    todoListMessegeError.style.display = "none";

  } else {
    todoListMassegeError.style.display = "block";
    todoListMassegeError.innerText = "Please enter a task!";
  }
}
