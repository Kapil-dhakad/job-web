import { useState } from 'react'
import api from '../services/api'


const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent)=> {
        e.preventDefault()
        try {
            await api.post('/auth/login', {email, password});
            alert('Login Successfull')
        } catch (err: any) {
            alert(err.response?.data?.message || 'Login failed')
        }
    }
  return (
    <form onSubmit={handleSubmit}>
         <h2>Login</h2>
         <input placeholder='Email' value={email} onChange={(e)=> setEmail(e.target.value)} />
         <input placeholder='password' value={password} onChange={(e)=> setPassword(e.target.value)}/>
         <button type='submit'>Login</button>
    </form>
  )
}

export default Login
