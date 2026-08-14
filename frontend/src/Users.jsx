import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Users = () => {
    const [users, setUsers] = useState([{ name: 'John Doe', email: 'john@example.com', age: 30 }]);
  return (
    <div className='container'>
        <div className='p-3 w-50 bg-white rounded '>
            <Link to="/create" className='btn btn-success mb-3'>Add User</Link>
            <table className='table'>
             <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Age</th>
                    <th>Action</th>
                </tr>
             </thead>

             <tbody>
                {users.map((user) => (
                   <tr>
                    <td>
                        {user.name}
                    </td>
                    <td>
                        {user.email} 
                    </td>
                    <td>
                        {user.age}
                    </td>
                    <td>
                        <Link to="update" className=''> Edit</Link>
                        <button className='btn btn-danger ml-2'>Delete</button>
                    </td>
                  </tr>
                  ))}
             </tbody>
            </table>
        </div>
    </div>
  )
}

export default Users