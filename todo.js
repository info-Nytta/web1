'use strict'

let todoContainer = JSON.parse(localStorage.getItem('todoContainer')) || []

window.addEventListener('load', () => {
    listTodo(todoContainer)
})

function messageTodo(count){
    const todoMessage = document.getElementById("todo-count")
    let content = ""
    if (count==0) content="Jelenleg nincs befejezetlen teendő."
    else content = `Jelenleg ${count} db befejezetlen teendő van.`
    todoMessage.innerText = content
}

function listTodo(tasks){
    const listContainer = document.getElementById('todo-list')
    listContainer.innerHTML = ""
    let readyTodoCount = 0

    tasks.forEach ((t) => {
        const card = document.createElement('div')
        card.classList.add("todo-box")
        if (t.ready) {
            card.classList.add("ready")
            readyTodoCount++
        }

        const content = `
                <div class="todo-name">${t.name}</div> 
                <img src="img/delete.png" alt="Törlés" class="todo-delete-btn">
                <img src="img/ok.png" alt="Kész" class="todo-ready-btn">     
                `
        card.innerHTML = content
        listContainer.appendChild(card)

        const buttonDelete = card.querySelector('.todo-delete-btn')
        buttonDelete.addEventListener('click', () => {
             deleteTodo(t.id)
             listTodo(todoContainer)
        })

        const buttonReady = card.querySelector('.todo-ready-btn')
        buttonReady.addEventListener('click', () => {
             readyTodo(t)
             listTodo(todoContainer)
        })
    })
    messageTodo(tasks.length-readyTodoCount)   
}

function newTodo() {
    if (todo.value != "") {
        let lastTodoId=0
		//------------------------------------------------------------------------------
        if (todoContainer.length>0) lastTodoId = todoContainer[todoContainer.length-1].id+1 
		// itt lefelejtettem a .id-t, ezért az új elemeknek NaN volt az id-ja
		//-----------------------------------------------------------------------------
		
        todoContainer.push({id: lastTodoId+1 , name: todo.value, ready: false})
        listTodo(todoContainer)
		
		//----------------------------------------------------------------------------
		// ezt még hozzátettem, hogy kiürüljön a beviteli mező
		todo.value = ""
		//----------------------------------------------------------------------------
    }
    else alert("Adja meg a teendő nevét!")
}
function deleteTodo(id){
    const index = todoContainer.findIndex ((i) => i.id === id )
	console.log(todoContainer)
    if (index !== -1) {
		
		// ------------------------------------------------------------
		// itt lefelejtettem a második paramétert, ezért mindent törölt
        todoContainer.splice(index,1) 
		// ------------------------------------------------------------
		
		console.log(todoContainer)
        saveTodoContainer()
    }
}
function saveTodoContainer(){
    localStorage.setItem('todoContainer',JSON.stringify(todoContainer))
}
function readyTodo(t){
    t.ready = true
    console.log(`${t.name} kész`)
}
