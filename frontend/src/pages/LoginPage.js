import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './auth.css'; // CSS file for styling
import '../components/NavbarSimple.css';
import logo from "../assets/logo.png";
const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '', role: '' });
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      alert('Login successful!');

      localStorage.setItem('user', JSON.stringify(res.data.user));

      localStorage.setItem("studentEmail", res.data.email);
      navigate(`/${res.data.user.role}/dashboard`);
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    }
  };

  return (<>
      {/* <nav className="navbar-simple">
      <div className="navbar-brand">
        <img src={logo} alt="School Logo" />
        <h2>Siksha</h2>
      </div>
      </nav> */}
    <div className="auth-container">
      
    
      <form className="auth-form" onSubmit={login}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          required
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          required
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        <select required onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>
        <button type="submit">Login</button>
        <p>
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </form>
    </div></>

  );
};

export default LoginPage;
