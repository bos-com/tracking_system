import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api/auth';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login({ email, password });
    setLoading(false);
    if(res.token){
      localStorage.setItem('token', res.token);
      nav('/dashboard');
    } else {
      setError(res.message || 'Login failed');
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      width: '100%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    }}>
      <div style={{ 
        background: '#fff',
        borderRadius: 16,
        padding: '50px 40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        width: '100%',
        maxWidth: 440
      }}>
        {/* Logo & Header */}
        <div style={{ marginBottom: 40, textAlign: 'center' }}>
          <div style={{ 
            width: 64,
            height: 64,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 16,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            marginBottom: 24,
            boxShadow: '0 4px 14px rgba(102, 126, 234, 0.4)'
          }}>📊</div>
          <h1 style={{ 
            margin: 0,
            fontSize: 32,
            fontWeight: 700,
            color: '#0f172a',
            marginBottom: 8
          }}>Welcome back</h1>
          <p style={{ 
            margin: 0,
            fontSize: 16,
            color: '#64748b'
          }}>Sign in to continue to your dashboard</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div style={{ 
              padding: '14px 16px',
              marginBottom: 24,
              background: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 10
          }}>
            <span style={{ fontSize: 18 }}>⚠️</span>
            <span style={{ color: '#991b1b', fontSize: 14, fontWeight: 500 }}>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={submit}>
          <div style={{ marginBottom: 20 }}>
              <label style={{ 
                display: 'block',
                marginBottom: 8,
                fontSize: 14,
                fontWeight: 600,
                color: '#334155'
            }}>Email Address</label>
            <input 
                type="email"
                placeholder="name@example.com" 
                value={email} 
                onChange={e=>setEmail(e.target.value)}
                required
                style={{ 
                  width: '100%',
                  padding: '13px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: 10,
                  fontSize: 15,
                  boxSizing: 'border-box',
                  transition: 'all 0.2s',
                  outline: 'none',
                  fontFamily: 'inherit'
                }}
                onFocus={e => e.target.style.borderColor = '#667eea'}
                onBlur={e => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={{ 
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#334155'
              }}>Password</label>
              <a href="#" style={{ 
                  fontSize: 13,
                  color: '#667eea',
                  textDecoration: 'none',
                  fontWeight: 600
              }}>Forgot password?</a>
            </div>
            <input 
                type="password"
                placeholder="Enter your password" 
                value={password} 
                onChange={e=>setPassword(e.target.value)}
                required
                style={{ 
                  width: '100%',
                  padding: '13px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: 10,
                  fontSize: 15,
                  boxSizing: 'border-box',
                  transition: 'all 0.2s',
                  outline: 'none',
                  fontFamily: 'inherit'
                }}
                onFocus={e => e.target.style.borderColor = '#667eea'}
                onBlur={e => e.target.style.borderColor = '#e2e8f0'}
              />
            </div>

          <button 
              type="submit" 
              disabled={loading}
              style={{ 
                width: '100%',
                background: loading ? '#94a3b8' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#fff',
                border: 'none',
                padding: '15px',
                borderRadius: 10,
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: 16,
                fontWeight: 700,
                boxShadow: loading ? 'none' : '0 4px 14px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s',
                marginBottom: 20
              }}
              onMouseEnter={e => !loading && (e.target.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => !loading && (e.target.style.transform = 'translateY(0)')}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Sign Up Link */}
        <div style={{ 
            textAlign: 'center',
            fontSize: 14,
            color: '#64748b'
        }}>
          Don't have an account?{' '}
          <Link 
            to="/register" 
            style={{ 
              color: '#667eea',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
}
