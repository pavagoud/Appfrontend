import React from "react";
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import GetTodoById from "./components/GetTodoById";

  function App(){
    return(

      <Router>
        <div>
          <h1><center> TodoApp </center></h1>
          <nav>
            <Link to="/"> All Projects</Link> | {" "}
            <Link to="/add"> Add Project</Link> |{" "}
            <Link to="/get"> Get Project byID</Link>
          </nav>
          <Routes>
          <Route path="/" element={<TodoList />} />
          <Route path="/add" element={< AddTodo/>} />
          <Route path="/get" element={<GetTodoById/>} />
        </Routes>
        </div>
      </Router>
    );

  }

  export default App;