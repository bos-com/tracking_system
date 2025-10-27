import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/auth';

export default function Register(){
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('recruiter');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await register({ name: username, email, password, role });
    setLoading(false);
    if(res.token){
      localStorage.setItem('token', res.token);
      nav('/dashboard');
    } else {
      setError(res.message || 'Registration failed');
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
          }}>Create account</h1>
          <p style={{ 
            margin: 0,
            fontSize: 16,
            color: '#64748b'
          }}>Start managing your projects today</p>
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
            }}>Full Name</label>
            <input 
              type="text"
              placeholder="John Doe" 
              value={username} 
              onChange={e=>setUsername(e.target.value)}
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
            <label style={{ 
              display: 'block',
              marginBottom: 8,
              fontSize: 14,
              fontWeight: 600,
              color: '#334155'
            }}>Password</label>
            <input 
              type="password"
              placeholder="Create a strong password" 
              value={password} 
              onChange={e=>setPassword(e.target.value)}
              required
              minLength={6}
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
            <p style={{ 
              margin: '6px 0 0 0',
              fontSize: 13,
              color: '#64748b'
            }}>Must be at least 6 characters</p>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ 
              display: 'block',
              marginBottom: 8,
              fontSize: 14,
              fontWeight: 600,
              color: '#334155'
            }}>Role</label>
            <select
              value={role}
              onChange={e=>setRole(e.target.value)}
              style={{ 
                width: '100%',
                padding: '13px 16px',
                border: '2px solid #e2e8f0',
                borderRadius: 10,
                fontSize: 15,
                boxSizing: 'border-box',
                transition: 'all 0.2s',
                outline: 'none',
                fontFamily: 'inherit',
                cursor: 'pointer',
                background: '#fff'
              }}
              onFocus={e => e.target.style.borderColor = '#667eea'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}
            >
              <option value="recruiter">Recruiter</option>
              <option value="interviewer">Interviewer</option>
              <option value="admin">Admin</option>
            </select>
            <p style={{ 
              margin: '6px 0 0 0',
              fontSize: 13,
              color: '#64748b'
            }}>Select your role in the organization</p>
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
            {loading ? 'Creating account...' : 'Create Account'}
          </button>

          <p style={{ 
            fontSize: 13,
            color: '#64748b',
            textAlign: 'center',
            marginBottom: 20
          }}>
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </form>

        {/* Sign In Link */}
        <div style={{ 
          textAlign: 'center',
          fontSize: 14,
          color: '#64748b'
        }}>
          Already have an account?{' '}
          <Link 
            to="/login" 
            style={{ 
              color: '#667eea',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
