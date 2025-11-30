import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../../axios';

export function AdminLoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate('');

    const performLogin = async (username, password) => {
        try {
            const response = await axios.post('user/login', { username, password });

            if (response.status === 200) {
                const token = response.data.token;
                localStorage.setItem('token', token);
                navigate('/admin');
            }
        } catch (error) {
            alert("Login failed. " + error.response.data.message);
            console.log(error);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        performLogin(username, password);
    };

    return (
        <div className="AdminLoginPage">
            <div className='title'>Welcome to <b>TRAVEL</b> Admin Panel</div>
            <div className='login-text'>Login Page</div>

            <form onSubmit={handleLogin}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <input type="submit" value="Login" />
            </form>
        </div>
    )
}