import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import { Login, Register } from './pages/AuthPages';

function NotFound() {
  return <main className="page-shell"><div className="empty-state not-found"><h1>404</h1><h3>We could not find that page.</h3><p>The page may have moved or the link may be incorrect.</p><Link to="/" className="btn btn-primary">Back to home</Link></div></main>;
}

export default function App() {
  return <BrowserRouter><AuthProvider><Navbar /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/events" element={<Events />} />
    <Route path="/events/:id" element={<EventDetails />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route element={<ProtectedRoute />}><Route path="/dashboard" element={<Dashboard />} /></Route>
    <Route element={<ProtectedRoute admin />}><Route path="/admin" element={<AdminDashboard />} /></Route>
    <Route path="*" element={<NotFound />} />
  </Routes></AuthProvider></BrowserRouter>;
}
