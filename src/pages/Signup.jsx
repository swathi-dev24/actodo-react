import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Signup(props)

{
    const users=props.users
     const setUsers=props.setUsers
     const [inputUser,setInputUser]=useState()
     const [inputpass,setInputPass]=useState()
    const navigate = useNavigate() 
        function handleInputUser(event)
        {
            setInputUser(event.target.value)
        }
    
        function handleInputPass(event)
        {
            setInputPass(event.target.value)
        }
        function addUsers()
        {
           
           setUsers([...users,{username:inputUser,password:inputpass}])
           navigate("/")
            //console.log(users)
        }

    return(
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-bold">Hey Hii</h1>
                <p>Signup here :)</p>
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
                    <input 
                        className="w-52 border-black p-1 bg-transparent border rounded-md"
                        type="password" 
                        placeholder="Confirm Password"
                    />

                    <button 
                     className="bg-yellow-500 p-1 border-black border rounded w-20" 
                    onClick={addUsers}
                    >
                    Signup
                    </button>
                </div>
                <p>Don't have an account?<Link className="underline text-blue-700" to={"/"}> Login</Link></p>

            </div>
        </div>
    )
}

export default Signup