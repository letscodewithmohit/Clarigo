import React, { useState } from 'react'
import api from './services/api'
import { useNavigate } from 'react-router-dom'

const CreateUser = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'User' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    function handleChange(e){
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        setError('')
    }

    async function handleSubmit(e){
        e.preventDefault()
        if (!form.name || !form.email || !form.password) return setError('Name, email and password are required')
        setLoading(true)
        try{
            await api.post('/users', form)
            navigate('/dashboard')
        }catch(err){
            setError(err?.response?.data?.message || 'Failed to create user')
        }finally{setLoading(false)}
    }

    return (
        <div className='container w-50'>
            <form onSubmit={handleSubmit} className='p-3 bg-white rounded'>
                <h2>Add User</h2>
                {error && <div className='alert alert-danger'>{error}</div>}

                <div className='mb-2'>
                    <label htmlFor='name'>Name</label>
                    <input name='name' id='name' className='form-control' value={form.name} onChange={handleChange} />
                </div>

                <div className='mb-2'>
                    <label htmlFor='email'>Email</label>
                    <input name='email' id='email' type='email' className='form-control' value={form.email} onChange={handleChange} />
                </div>

                <div className='mb-2'>
                    <label htmlFor='password'>Password</label>
                    <input name='password' id='password' type='password' className='form-control' value={form.password} onChange={handleChange} />
                </div>

                <div className='mb-3'>
                    <label htmlFor='role'>Role</label>
                    <select id='role' name='role' className='form-select' value={form.role} onChange={handleChange}>
                        <option value='User'>User</option>
                        <option value='Admin'>Admin</option>
                    </select>
                </div>

                <button className='btn btn-success' disabled={loading}>{loading ? 'Creating...' : 'Add User'}</button>
            </form>
        </div>
    )
}

export default CreateUser