const $ = document.querySelector.bind(document)
const $$ = document.querySelectorAll.bind(document)
const form = $("#form")
const root = $("#todos")
const app = {
    todos: [],
    getTodos() {
        this.todos = JSON.parse(localStorage.getItem("todos")) || []
    },
    addTodo(value) {
        this.todos.push({
            completed: false,
            text: value
        })
    },
    togglecomplete(index) {
        this.todos[index].completed = !this.todos[index].completed
        this.render()
    },
    deleteTodo(index) {
        this.todos.splice(index, 1)
    },
    updateTodo(index, value) {
        this.todos[index].text = value
    },
    saveTodos() {
        localStorage.setItem("todos", JSON.stringify(this.todos))
    },
    handleEvent() {
        _this = this
        form.onsubmit = function (e) {
            e.preventDefault()
            const data = new FormData(this)
            if (!data.get("todo")) return
            _this.addTodo(data.get("todo"))
            this.reset()
            _this.render()
            _this.saveTodos()
        }
        root.onclick = function (e) {
            // e.stopPropagation()
            
            let item = e.target.parentElement
            let inp = item.querySelector("input")
            if (e.target.classList.contains("todo-edit"))
            {
                if (inp.disabled)
                {
                    inp.disabled = false
                } else {{
                    inp.disabled = true
                    _this.updateTodo(inp.dataset.index, inp.value)
                    _this.saveTodos()
                }}
                
            }
            if (e.target.classList.contains("todo-delete"))
            {
                _this.deleteTodo(inp.dataset.index)
                _this.saveTodos()
                _this.render()
            }

            if (e.target.tagName == "LI") {
                inp = e.target.querySelector("input")
                console.log(inp.dataset.index);
                
                _this.togglecomplete(inp.dataset.index)
                _this.saveTodos()
            }

        }
    },
    render() {
        const html = this.todos.map((todo, index) => `
        <li>
        <input class="${todo.completed ? "completed" : ""}" type="text" name="" id="" value="${todo.text}" data-index="${index}" disabled>
        <button class="todo-edit"><i class="fas fa-pencil"></i></button>
        <button class="todo-delete"><i class="fas fa-xmark"></i></button>
        </li>
        `)
        root.innerHTML = html.join("")

    },
    start() {
        this.getTodos()
        this.render()
        this.handleEvent()
    },
    clear() {
        this.todos = []
        this.render()
        localStorage.clear()
    }
}

app.start()