let list = []; 

const input = document.querySelector("#input");
const ulList = document.querySelector("#task-list");
const add = document.querySelector("#add-task");

add.addEventListener("click", addNewTask); 

function addNewTask() {
    const taskText = input.value;
    if (taskText === "") return; 

    list.push(taskText); 
    

    input.value = "";    

    renderTodo();        
}

function createToDo(itemText, index) {
    const li = document.createElement("li");
    li.classList.add("list");
    
    const span = document.createElement("span");
    span.innerText = itemText; 
    span.classList.add("task-span");
    
    const del = document.createElement("button");
    del.innerText = "Delete";
    del.classList.add("del")
    del.addEventListener("click", () => {
        deleteItem(index); 
    });
    
    li.append(span);
    li.append(del);
    return li;
}

function renderTodo() {
    ulList.innerHTML = ""; 
    list.forEach((itemText, index) => {
        const li = createToDo(itemText, index);
        ulList.append(li); 
    });  
}

function deleteItem(index) {
    list.splice(index, 1); 
    renderTodo();          
}
