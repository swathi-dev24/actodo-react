import { useState } from "react"

function TodoForm(props)
{
    const activityArr = props.activityArr
    const setactivityArr = props.setactivityArr
    
    const [newActivity,setNewActivity]=useState("")

    function handleChange(event)
    {
        setNewActivity(event.target.value)
    }

    function addActivity()
    {
        setactivityArr([...activityArr,{id:activityArr.length+1,activity:newActivity}])
        setNewActivity("")

    }
    return(
         <div className="flex flex-col gap-3">
                <h1 className="text-xl font-medium">Manage Activities</h1>
                <div>
                <input value={newActivity} onChange={handleChange} type="text" className="border border-black bg-transparent p-1" placeholder="Next Activity.."/> 
                <button onClick={addActivity}className="border border-black bg-black text-white p-1 rounded ml-1">ADD</button>
                </div>
        </div>
    )
}

export default TodoForm