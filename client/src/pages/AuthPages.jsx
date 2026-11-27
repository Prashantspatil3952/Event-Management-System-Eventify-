import { useState } from 'react';
import { ArrowLeft, CalendarDays, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api, { getErrorMessage } from '../api';
import { useAuth } from '../context/AuthContext';

function AuthLayout({ title, subtitle, children, footer }) {
  return <main className="auth-page"><Link to="/" className="auth-back"><ArrowLeft size={16} /> Back to home</Link><section className="auth-card"><Link className="brand auth-brand" to="/"><span className="brand-icon"><CalendarDays size={20} /></span> eventify</Link><h1>{title}</h1><p className="auth-subtitle">{subtitle}</p>{children}<div className="auth-footer">{footer}</div></section><p className="auth-bottom-note">Find your next reason to get together.</p></main>;
}

export function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const { data } = await api.post('/auth/login', form); signIn(data);
      const destination = location.state?.from?.pathname || (data.user.role === 'admin' ? '/admin' : '/dashboard');
      navigate(destination, { replace: true });
    } catch (err) { setError(getErrorMessage(err)); } finally { setBusy(false); }
  };
  return <AuthLayout title="Welcome back" subtitle="Log in to manage your events and bookings." footer={<>New to Eventify? <Link to="/register">Create an account</Link></>}>
    <form className="auth-form" onSubmit={submit}>{error && <div className="alert alert-error">{error}</div>}<label className="field">Email address<span className="input-icon"><Mail size={17} /><input type="email" name="email" value={form.email} onChange={change} required autoComplete="email" placeholder="you@example.com" /></span></label><label className="field">Password<span className="input-icon"><LockKeyhole size={17} /><input type="password" name="password" value={form.password} onChange={change} required autoComplete="current-password" placeholder="Enter your password" /></span></label><button className="btn btn-primary btn-full" disabled={busy}>{busy ? 'Logging in...' : 'Log in'}</button></form>
  </AuthLayout>;
}

export function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError('');
    if (form.password.length < 8) return setError('Password must contain at least 8 characters.');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.');
    setBusy(true);
    try { const { data } = await api.post('/auth/register', { name: form.name, email: form.email, password: form.password }); signIn(data); navigate('/dashboard'); }
    catch (err) { setError(getErrorMessage(err)); } finally { setBusy(false); }
  };
  return <AuthLayout title="Create your account" subtitle="Join in and start booking experiences." footer={<>Already have an account? <Link to="/login">Log in</Link></>}>
    <form className="auth-form" onSubmit={submit}>{error && <div className="alert alert-error">{error}</div>}<label className="field">Full name<span className="input-icon"><UserRound size={17} /><input name="name" value={form.name} onChange={change} required minLength="2" maxLength="60" autoComplete="name" placeholder="Your name" /></span></label><label className="field">Email address<span className="input-icon"><Mail size={17} /><input type="email" name="email" value={form.email} onChange={change} required autoComplete="email" placeholder="you@example.com" /></span></label><label className="field">Password<span className="input-icon"><LockKeyhole size={17} /><input type="password" name="password" value={form.password} onChange={change} required minLength="8" autoComplete="new-password" placeholder="At least 8 characters" /></span></label><label className="field">Confirm password<input type="password" name="confirmPassword" value={form.confirmPassword} onChange={change} required autoComplete="new-password" placeholder="Re-enter your password" /></label><button className="btn btn-primary btn-full" disabled={busy}>{busy ? 'Creating account...' : 'Create account'}</button><small className="form-help">By creating an account, you agree to use this student project responsibly.</small></form>
  </AuthLayout>;
}
