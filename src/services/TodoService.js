const BASE_URL = "http://localhost:5000";

export async function getAllTodos() {

    const res = await fetch(`${BASE_URL}/search/all`);
    if(!res.ok) throw new Error("Failed to fetch todos")
    return res.json();
    
}

export async function addTodo(todo) {
  
  const res = await fetch(`${BASE_URL}/search`,{

    method: "POST",

    headers: {"Content-Type" : "application/json"},

    body: JSON.stringify(todo),
});
if(!res.ok) throw new Error("Failed to add todo");
 
return res.json();
}

export async function getTodoById(id){

    const res = await fetch(`${BASE_URL}/Search/${id}`);
    if(!res.ok) throw new Error("Todo not found");

    return res.json();
}