import TodoForm from "./TodoForm"
import TodoList from "./TodoList"
import { useState } from "react"
function TodoContainer()
{
      const [activityArr,setactivityArr]=useState([
            {
                id:1,
                activity:"Go for a walk"
            },
             {
                id:2,
                activity:"Have a Breakfast"
            }
        ])
    
    return(
        <div className="flex gap-5 flex-wrap">
           <TodoForm activityArr={activityArr} setactivityArr={setactivityArr}/>
            <TodoList activityArr={activityArr} setactivityArr={setactivityArr}/>
         </div>
    )
}

export default TodoContainer