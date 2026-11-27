import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { CalendarDays, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const close = () => setOpen(false);
  const logout = () => { signOut(); close(); navigate('/'); };
  return (
    <header className="topbar">
      <div className="nav-wrap">
        <Link className="brand" to="/" onClick={close}><span className="brand-icon"><CalendarDays size={20} /></span> eventify</Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/events" onClick={close}>Explore Events</NavLink>
          {user && user.role === 'user' && <NavLink to="/dashboard" onClick={close}>My Bookings</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" onClick={close}>Admin Dashboard</NavLink>}
          {user ? <><span className="nav-user">Hi, {user.name.split(' ')[0]}</span><button className="btn btn-outline btn-small" onClick={logout}>Log out</button></> : <><Link to="/login" onClick={close}>Log in</Link><Link className="btn btn-primary btn-small" to="/register" onClick={close}>Get started</Link></>}
        </nav>
      </div>
    </header>
  );
}
