import { useState } from "react";
import {Link, useNavigate} from "react-router-dom";
function Login(props)
{
    const [inputUser,setInputUser]=useState()
    const [inputpass,setInputPass]=useState()
    const [rusers,setRusers]=useState(true)
    const navigate=useNavigate()
    const users=props.users

    function handleInputUser(event)
    {
        setInputUser(event.target.value)
    }

    function handleInputPass(event)
    {
        setInputPass(event.target.value)
    }
    function handleCheck()
    {
        //console.log(users)
        var userFound=false
        users.forEach(function(item)
        {
            if(item.username === inputUser && item.password === inputpass)
            {
                console.log("Login Successful")
                userFound=true
                navigate("/landing",{state:{user:inputUser}})
            }
        })
        if(userFound === false)
        {
            console.log("Login failed")
            setRusers(false)
        }
        
    }
     
    return(
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-bold">Hey Hii</h1>
                {rusers ? <p>I help you manage your activities after you login :)</p> : <p className="text-red-600">Please Signup Before You Login</p>}
                
                <div className="flex flex-col my-2 gap-2">

                    <input 
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        type="text"
                        placeholder="Username"
                        onChange={handleInputUser}
                    />
                    <input 
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        type="password" 
                        placeholder="Password"
                        onChange={handleInputPass}
                    />

                    <button className="bg-[#8272DA] p-1 border-black border rounded w-20" onClick={handleCheck}>Login</button>
                </div>
                <p>Don't have an account?<Link className="underline text-blue-700" to={'/signup'}>Signup</Link></p>

            </div>
        </div>
    )
}

export default Login