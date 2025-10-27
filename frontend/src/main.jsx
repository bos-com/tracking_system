import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Team from './pages/Team';
import Analytics from './pages/Analytics';
import Messages from './pages/Messages';
import Email from './pages/Email';
import Calendar from './pages/Calendar';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import ActivityLogs from './pages/ActivityLogs';
import Jobs from './pages/Jobs';
import Candidates from './pages/Candidates';
import Interviews from './pages/Interviews';
import './styles/app.css';

function RequireAuth({ children }){
  const token = localStorage.getItem('token');
  if(!token) return <Navigate to='/login' replace />;
  return children;
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App/>}>
        <Route index element={<Navigate to='/dashboard' replace />} />
        <Route path='login' element={<Login/>} />
        <Route path='register' element={<Register/>} />
        <Route path='dashboard' element={<RequireAuth><Dashboard/></RequireAuth>} />
        <Route path='tasks' element={<RequireAuth><Tasks/></RequireAuth>} />
        <Route path='team' element={<RequireAuth><Team/></RequireAuth>} />
        <Route path='analytics' element={<RequireAuth><Analytics/></RequireAuth>} />
        <Route path='messages' element={<RequireAuth><Messages/></RequireAuth>} />
        <Route path='email' element={<RequireAuth><Email/></RequireAuth>} />
        <Route path='calendar' element={<RequireAuth><Calendar/></RequireAuth>} />
        <Route path='settings' element={<RequireAuth><Settings/></RequireAuth>} />
        <Route path='profile' element={<RequireAuth><Profile/></RequireAuth>} />
        <Route path='activity' element={<RequireAuth><ActivityLogs/></RequireAuth>} />
        <Route path='jobs' element={<RequireAuth><Jobs/></RequireAuth>} />
        <Route path='candidates' element={<RequireAuth><Candidates/></RequireAuth>} />
        <Route path='interviews' element={<RequireAuth><Interviews/></RequireAuth>} />
      </Route>
    </Routes>
  </BrowserRouter>
);
