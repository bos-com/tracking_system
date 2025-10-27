import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';

export default function App(){
  const nav = useNavigate();
  const location = useLocation();
  
  function logout(){
    localStorage.removeItem('token');
    nav('/login');
  }
  
  const hasToken = !!localStorage.getItem('token');
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if(isAuthPage || !hasToken){
    return <Outlet />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fa' }}>
      <aside style={{ 
        width: 70, 
        background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 0',
        boxShadow: '2px 0 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ 
          width: 40, 
          height: 40, 
          background: '#fff', 
          borderRadius: 10, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          marginBottom: 30,
          fontSize: 20
        }}>📊</div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <SidebarIcon icon="🏠" to="/dashboard" active={location.pathname === '/dashboard'} />
          <SidebarIcon icon="💼" to="/jobs" active={location.pathname === '/jobs'} />
          <SidebarIcon icon="👥" to="/candidates" active={location.pathname === '/candidates'} />
          <SidebarIcon icon="📅" to="/interviews" active={location.pathname === '/interviews'} />
          <SidebarIcon icon="📋" to="/tasks" active={location.pathname === '/tasks'} />
          <SidebarIcon icon="👨‍👩‍👧‍👦" to="/team" active={location.pathname === '/team'} />
          <SidebarIcon icon="📊" to="/analytics" active={location.pathname === '/analytics'} />
          <SidebarIcon icon="💬" to="/messages" active={location.pathname === '/messages'} />
          <SidebarIcon icon="📧" to="/email" active={location.pathname === '/email'} />
          <SidebarIcon icon="🗓️" to="/calendar" active={location.pathname === '/calendar'} />
          <SidebarIcon icon="⚙️" to="/settings" active={location.pathname === '/settings'} />
        </div>
        
        <SidebarIcon icon="👤" to="/profile" active={location.pathname === '/profile'} />
        <button 
          onClick={logout}
          style={{ 
            width: 40, 
            height: 40, 
            background: 'rgba(255,255,255,0.2)', 
            border: 'none',
            borderRadius: 10,
            color: '#fff',
            cursor: 'pointer',
            fontSize: 18,
            marginTop: 20
          }}
        >🚪</button>
      </aside>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </main>
    </div>
  );
}

function SidebarIcon({ icon, active, to }){
  return (
    <Link to={to} style={{ textDecoration: 'none' }}>
      <div 
        style={{ 
          width: 40, 
          height: 40, 
          background: active ? 'rgba(255,255,255,0.3)' : 'transparent',
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20,
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}
        onMouseEnter={e => {
          if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
        }}
        onMouseLeave={e => {
          if (!active) e.currentTarget.style.background = 'transparent';
        }}
      >
        {icon}
      </div>
    </Link>
  );
}
