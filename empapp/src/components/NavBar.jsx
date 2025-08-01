import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import Add from './Add'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
<AppBar>
    <Toolbar>
      <h4>EmployeeApp</h4> &nbsp;&nbsp;
      <Link to='/'>
      <Button variant='contained'>HOME</Button>
      </Link>&nbsp;&nbsp;&nbsp;&nbsp;
      <Link to='/add'>
      <Button variant='contained'>ADD</Button>
      </Link>
      
        
    </Toolbar>
</AppBar><br /><br /><br />
    </div>
  )
}

export default NavBar