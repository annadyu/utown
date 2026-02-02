import { useState } from 'react';
import { login } from '../../../services/api/auth.api';
import { useNavigate } from 'react-router-dom';
import './AdminLoginPage.scss';
import UTownWhiteLogo from '../../../assets/admin/icons/UTownWhiteLogo.svg';

const AdminLoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(username, password);

      localStorage.setItem('accessToken', res.data.token);
      const user = { user: { roles: ['ADMIN'], username } };
      localStorage.setItem('registeredUser', JSON.stringify(user));

      navigate('/admin/clients');
    } catch (err) {
      alert('Login failed. Check username/password.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <form className="login-form" onSubmit={onSubmit}>
        <div className="login-form__logo">
          <img src={UTownWhiteLogo} alt="UTown Logo" />
        </div>
        <h1 className="login-form__title">Admin Login</h1>

        <label className="login-form__label">
          Username
          <input
            className="login-form__input"
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        </label>

        <label className="login-form__label">
          Password
          <input
            className="login-form__input"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </label>

        <button type="submit" className="login-form__button" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default AdminLoginPage;
