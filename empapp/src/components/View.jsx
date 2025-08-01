import React, { useState } from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import axios from 'axios';
import { Button } from '@mui/material';

const View = () => {
    var[employee,Setemployee]=useState([])
    axios.get("http://localhost:3000/view")
    .then((res)=>{
        console.log(res.data)
        Setemployee(res.data)
    })

    const delValue=(id)=>{
        axios.delete("http://localhost:3000/remove/"+id)
        .then((res)=>{
            alert(res.data)
          window.location.reload();
        })
    }
  return (
    <div>
        <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>      Name           </TableCell>
            <TableCell align="right">   Age    </TableCell>
            <TableCell align="right">   Dept  </TableCell>
            <TableCell align="right">   salary    </TableCell>   
             <TableCell align="right">  </TableCell>      
          </TableRow>
        </TableHead>
        <TableBody>
          {employee.map((row) => (
            <TableRow
              
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.age}</TableCell>
              <TableCell align="right">{row.dept}</TableCell>
              <TableCell align="right">{row.salary}</TableCell>
            <TableCell align="right">
                <Button variant='contained' onClick={()=>{delValue(row._id)}}>DELETE</Button>
            </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </div>
  )
}

export default View