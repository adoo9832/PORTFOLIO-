
import React, { useState } from 'react';

const Login: React.FC<{ onLogin: () => void, onCancel: () => void }> = ({ onLogin, onCancel }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified Auth for demonstration
    if (email === 'admin@ohayo.com' && password === 'studio2024') {
      localStorage.setItem('bx_auth', 'true');
      onLogin();
    } else {
      setError('Invalid credentials. Hint: admin@ohayo.com / studio2024');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
      <div className="max-w-md w-full px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black tracking-tight mb-2">Editor Access</h2>
          <p className="text-zinc-500">Sign in to manage your portfolio</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <input 
              type="email" 
              placeholder="Email address"
              className="apple-input w-full px-5 py-4 rounded-2xl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <input 
              type="password" 
              placeholder="Password"
              className="apple-input w-full px-5 py-4 rounded-2xl"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-red-500 text-xs text-center mt-2">{error}</p>}
          
          <button type="submit" className="btn-primary w-full py-4 rounded-2xl font-bold mt-4 shadow-2xl">
            Sign In
          </button>
        </form>
        
        <button onClick={onCancel} className="w-full text-zinc-500 text-sm mt-8 hover:text-white transition-colors">
          Return to portfolio
        </button>
      </div>
    </div>
  );
};

export default Login;
