import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import View from './View'
import axios from 'axios'

const Add = () => {
    //usestate 
     var[user,SetUser]=useState({name:"",age:"",dept:"",salary:""})

    const inputHandler=(e)=>{
        SetUser({...user,[e.target.name]:e.target.value})
        console.log(user)
    }
    const addHandler=()=>{
       axios.post("http://localhost:3000/add",user)
       .then((res)=>{
        alert(res.data)
       })

    }

        const delValue=(id)=>{
       axios.post("http://localhost:3000/add",user)
       .then((res)=>{
        alert(res.data)
       })

    }

  return (
    
    <div>
       <TextField variant='outlined' label='Name' name='name' value={user.name}  onChange={inputHandler}/><br /><br /><br />
       <TextField variant='outlined' label='Age'  name='age' value={user.age} onChange={inputHandler}/><br /><br /><br />
       <TextField variant='outlined' label='Dept'  name='dept' value={user.dept} onChange={inputHandler}/><br /><br /><br />
       <TextField variant='outlined' label='Salary'  name='salary' value={user.salary} onChange={inputHandler}/><br /><br /><br />
       <Button variant='contained' onClick={addHandler}>ADD</Button>
    </div>
  )
}

export default Add