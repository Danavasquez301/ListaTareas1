
let tasks = []

//funcion para agregar una tarea 


function addTask(){
    const taskInput = document.getElementById("taskInput").value;
    const errorDiv = document.getElementById("error");

//Manejo de excepciones: si el campo esta vacio, no agregar la tarea 

    try {
        if(!taskInput.trim()){
            throw  new Error("¡Por favor ingrese una tarea válida!")

        }

        
        const task = {
            text: taskInput,
            completed: false
        };

        tasks.push(task);
        displayTasks();
        document.getElementById("taskInput").value = '';//limpiar input
        errorDiv.innerHTML = '';//limpiar mensajes de error
    }catch (error){
        errorDiv.innerHTML = error.message;
    }



}

function displayTasks(){

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = '';

// recorrer arreglo de tarea ciclo for

for (let i = 0; i < tasks.length; i ++) {
    const li = document.createElement("li");
    li.textContent = tasks[i].text;
    


//crear boton para marcar la tarea commo completa
    const markBtn = document.createElement("button")
    markBtn.textContent = tasks[i].completed ? "Desmarcar" : "Marcar como realizada"
    markBtn.className = "mark-completed";
    markBtn.onclick = function(){

        tasks[i].completed = !tasks[i].completed;

        displayTasks(); //volvemos a mostrar la lista
    };


    const deleteBtn =document.createElement("button");
    deleteBtn.textContent="Eliminar";
    deleteBtn.className = "delete";
    deleteBtn.onclick = function(){
        tasks.splice(i, 1);//eliminar tarea del arreglo
        displayTasks();//volver a mostrar la lista


    };


    li.appendChild(markBtn);//añadir boton de marcar ccompletado
    li.appendChild(deleteBtn);//añadir boton de eliminar 
    taskList.appendChild(li);
}
}
