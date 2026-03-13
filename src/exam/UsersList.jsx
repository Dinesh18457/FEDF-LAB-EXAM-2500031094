import React, { useEffect, useState } from "react";
import "./UsersList.css";

export default function UsersList(){

  const [users,setUsers] = useState([]);

  useEffect(()=>{

    const loadUsers = () => {
      const data = JSON.parse(localStorage.getItem("users")) || [];
      setUsers(data);
    };

    loadUsers();

  },[]);

  return(
    <div className="users-list">

      <h2>Registered Teachers</h2>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Subject</th>
          </tr>
        </thead>

        <tbody>
        {
          users.map((user,index)=>(
            <tr key={index}>
              <td>{index+1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.subject}</td>
            </tr>
          ))
        }
        </tbody>

      </table>

    </div>
  )
}