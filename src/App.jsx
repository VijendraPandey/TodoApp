import { useState } from "react";
import { nanoid } from 'nanoid';
import Create from "./components/Create";
import Read from "./components/Read";

const App = () => {

    const [todos, setTodos] = useState([
        {id:1, title:"Kaam karle bhai", isCompleted:false},
    ]);

    return <div className="text-white flex w-screen h-screen bg-gray-800 p-10">
        <Create todos = {todos} setTodos = {setTodos} />
        <hr />
        <Read todos = {todos} setTodos = {setTodos}/>
    </div>
}

export default App;