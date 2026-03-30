import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './auth.css';

const RegisterPage = () => {
  const [form, setForm] = useState({ email: '', password: '', role: 'teacher' ,confirmpassword:''});
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', form);
      alert(res.data.message);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem("studentEmail", res.data.email);

      navigate(`/${form.role}/dashboard`);
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={register}>
        <h2>Register</h2>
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
        <input
          type="password"
          placeholder="Confirm Password"
          required
          onChange={e => setForm({ ...form, confirmpassword: e.target.value })}
        />
        <select required onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>
        <button type="submit">Register</button>
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
