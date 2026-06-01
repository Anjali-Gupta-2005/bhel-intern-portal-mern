import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home         from './pages/Home';
import Register     from './pages/Register';
import Login        from './pages/hr/Login';
import Dashboard    from './pages/hr/Dashboard';
import Pending      from './pages/hr/Pending';
import Current      from './pages/hr/Current';
import InternDetail from './pages/hr/InternDetail';
import Attendance   from './pages/hr/Attendance';
import Past from './pages/hr/Past';
import NotFound from './pages/NotFound';


function PrivateRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/hr/login" />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"               element={<Home />} />
          <Route path="/register"       element={<Register />} />
          <Route path="/hr/login"       element={<Login />} />
          <Route path="/hr/home"        element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/hr/pending"     element={<PrivateRoute><Pending /></PrivateRoute>} />
          <Route path="/hr/current"     element={<PrivateRoute><Current /></PrivateRoute>} />
          <Route path="/hr/intern/:id"  element={<PrivateRoute><InternDetail /></PrivateRoute>} />
          <Route path="/hr/attendance"  element={<PrivateRoute><Attendance /></PrivateRoute>} />
          <Route path="/hr/past" element={<PrivateRoute><Past /></PrivateRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

