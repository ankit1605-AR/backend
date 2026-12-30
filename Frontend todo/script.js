
const todos = document.getElementById("todos");

async function getTodos() {
    const reponse = await fetch("http://localhost:5000/todos",{method:"GET"});
    const { data } = await reponse.json();
    showTodo(data);
    // console.log(data);
}
getTodos()


function showTodo(data) {


    data.map((t) => {
        const ul = document.createElement("ul");
        const li = document.createElement("li");
        const p = document.createElement("p");
        li.textContent = t.title;
        p.textContent = t.description;
        ul.append(li,p)
        todos.append(ul)
    })


}




