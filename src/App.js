import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {BrowserRouter, Route,Routes} from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import TodoContainer from './components/TodoContainer';
const root = ReactDOM.createRoot(document.getElementById('root'));

function App()
{
   const [users,setUsers]=useState(
     [
        {
          username:"John",
          password:"123"
       }

    ]
  )

  return(
    <div>
       <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login users={users} setUsers={setUsers}/>}></Route>
          <Route path='/signup' element={<Signup users={users} setUsers={setUsers}/>}></Route>
           <Route path='/landing' element={<Landing/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
   
}

export default App

