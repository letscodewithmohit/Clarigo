import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { useNavigate, Link } from 'react-router-dom'

const AdminDashboard = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(()=>{
    fetchUsers()
  },[])

  async function fetchUsers(){
    try{
      const res = await api.get('/users')
      setUsers(res.data)
    }catch(err){
      console.error(err)
    }finally{setLoading(false)}
  }

  async function handleDelete(id){
    if (!confirm('Delete this user?')) return;
    try{ await api.delete(`/users/${id}`); fetchUsers() }catch(err){console.error(err)}
  }

  return (
    <div className="card shadow-sm border-0 p-3" style={{ marginTop: 20 }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="m-0">Admin Dashboard</h3>
        <Link to="/create" className="btn btn-sm btn-success">Add User</Link>
      </div>
      {loading ? <p>Loading users...</p> : (
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>navigate(`/update/${u._id}`)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={()=>handleDelete(u._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
