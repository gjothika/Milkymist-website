import React, { useEffect, useState } from 'react'
import axios from 'axios'

const StudentList = () => {


  const [students, setStudents] = useState([])
  

  useEffect(() => {
    axios.get("http://localhost:5000/StudentList")
      .then((res) => {
        setStudents(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])
  

  return (
    <div className="container mt-5 table-responsive">
      <h2>Student Details</h2>
  <table className="table">
   <thead>
    <tr>
      <th scope="col">S.No</th>
      <th scope="col">FirstName</th>
      <th scope="col">LastName</th>
      <th scope="col">Email</th>
      <th scope="col">Phone</th>
      <th scope="col">Location</th>
      <th scope="col">ProductName</th>
      <th scope="col">OtherDetails</th>
      
    </tr>
  </thead>
  <tbody>
 
    
{
            students.length > 0 ? (
              students.map((stu, index) => (
                <tr key={stu._id}>
                  <td>{index + 1}</td>
                  <td>{stu.firstname}</td>
                  <td>{stu.lastname}</td>
                  <td>{stu.email}</td>
                  <td>{stu.mobile}</td>
                  <td>{stu.location}</td>
                  <td>{stu.productname}</td>
                  <td>{stu.others}</td>
                  
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center text-danger">
                  No data found
                </td>
                </tr>
            )
          }

          

  </tbody>
</table>
    </div>

    
  )
}

export default StudentList