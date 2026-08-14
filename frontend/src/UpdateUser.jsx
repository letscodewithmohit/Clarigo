import React, { useEffect, useState } from 'react'
import api from './services/api'
import { useParams, useNavigate } from 'react-router-dom'

const UpdateUser = () => {
    const { id } = useParams()
    const [form, setForm] = useState({ name: '', email: '', role: 'User' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(()=>{ if (id) fetchUser() }, [id])

    async function fetchUser(){
        try{
            const res = await api.get(`/users`)
            const u = res.data.find(x=> x._id === id)
            if (u) setForm({ name: u.name, email: u.email, role: u.role })
        }catch(err){ console.error(err); setError('Failed to load user') }
    }

    function handleChange(e){
        const { name, value } = e.target
        setForm(prev=> ({ ...prev, [name]: value }))
        setError('')
    }

    async function handleSubmit(e){
        e.preventDefault()
        setLoading(true)
        try{
            await api.put(`/users/${id}`, form)
            navigate('/dashboard')
        }catch(err){ setError(err?.response?.data?.message || 'Update failed') }
        finally{ setLoading(false) }
    }

    return (
        <div className='container w-50'>
            <form onSubmit={handleSubmit} className='p-3 bg-white rounded'>
                <h2>Update User</h2>
                {error && <div className='alert alert-danger'>{error}</div>}

                <div className='mb-2'>
                    <label htmlFor='name'>Name</label>
                    <input name='name' id='name' className='form-control' value={form.name} onChange={handleChange} />
                </div>

                <div className='mb-2'>
                    <label htmlFor='email'>Email</label>
                    <input name='email' id='email' type='email' className='form-control' value={form.email} onChange={handleChange} />
                </div>

                <div className='mb-3'>
                    <label htmlFor='role'>Role</label>
                    <select id='role' name='role' className='form-select' value={form.role} onChange={handleChange}>
                        <option value='User'>User</option>
                        <option value='Admin'>Admin</option>
                    </select>
                </div>

                <button className='btn btn-primary' disabled={loading}>{loading ? 'Updating...' : 'Update User'}</button>
            </form>
        </div>
    )
}

export default UpdateUser