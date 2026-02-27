import React, { useState } from 'react';

interface LoginProps {
  onLogin: (creds: { username: string; email: string; password: string; role: 'admin' | 'student' }) => void;
  onCreate: (creds: { username: string; email: string; password: string; role: 'admin' | 'student' }) => void;
}

export default function Login({ onLogin, onCreate }: LoginProps) {
  const [activeRole, setActiveRole] = useState<'student' | 'admin'>('student');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const validatePassword = (p: string) => {
    if (p.length === 0) return 'Password is required.';
    const missing: string[] = [];
    if (!/[a-z]/.test(p)) missing.push('lowercase');
    if (!/[A-Z]/.test(p)) missing.push('uppercase');
    if (missing.length) return `Password must include: ${missing.join(' and ')}.`;
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validatePassword(password);
    setPasswordError(err);
    if (err) return;
    onLogin({ username: username.trim(), email: email.trim(), password, role: activeRole });
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validatePassword(password);
    setPasswordError(err);
    if (err) return;
    // Auto sign-in after account creation by calling onSubmit
    onCreate({ username: username.trim(), email: email.trim(), password, role: activeRole });
    // reset creation state
    setCreating(false);
  };

  // refine validation messages: empty, too short, missing classes
  const validatePasswordMessage = (p: string) => {
    if (p.length === 0) return 'Password is required.';
    if (p.length < 8) return 'Password must be at least 8 characters.';
    // check individual requirements
    const missing: string[] = [];
    if (!/[a-z]/.test(p)) missing.push('lowercase');
    if (!/[A-Z]/.test(p)) missing.push('uppercase');
    if (!/\d/.test(p)) missing.push('number');
    if (!/[^A-Za-z0-9]/.test(p)) missing.push('special character');
    if (missing.length === 0) return null;
    return `Password must include: ${missing.join(', ')}.`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-500 p-6">
      <div className="w-full max-w-md bg-[#1d1a1a] rounded-2xl shadow-2xl p-8 text-white">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
            <span className="text-2xl">💜</span>
          </div>
          <h1 className="text-2xl font-bold text-white">WellCampus</h1>
          <div className="text-sm text-stone-400 mb-6">Member Login</div>
        </div>

        <div className="bg-[#2b2929] rounded-full p-1 mb-6 flex items-center">
          <button
            onClick={() => setActiveRole('student')}
            className={`flex-1 py-2 rounded-full text-sm font-medium ${activeRole === 'student' ? 'bg-white text-indigo-700 shadow' : 'text-stone-400'}`}
          >
            Member
          </button>
          <button
            onClick={() => setActiveRole('admin')}
            className={`flex-1 py-2 rounded-full text-sm font-medium ${activeRole === 'admin' ? 'bg-white text-indigo-700 shadow' : 'text-stone-400'}`}
          >
            Admin
          </button>
        </div>

        {!creating ? (
          <form onSubmit={handleSubmit}>
          <label className="block mb-3">
            <span className="text-sm text-stone-400">Username</span>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              placeholder="venkat"
              className="mt-1 block w-full rounded border px-3 py-2 bg-white text-black placeholder-stone-300"
            />
          </label>

          <label className="block mb-3">
            <span className="text-sm text-stone-400">Email</span>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="demo@gmail.com"
              className="mt-1 block w-full rounded border px-3 py-2 bg-white text-black placeholder-stone-300"
            />
          </label>

          <label className="block mb-3">
            <span className="text-sm text-stone-400">Password</span>
            <input
              type="password"
              value={password}
              onChange={e => {
                setPassword(e.target.value);
                setPasswordError(validatePassword(e.target.value));
              }}
              required
              placeholder=""
              className="mt-1 block w-full rounded border px-3 py-2 bg-white text-black placeholder-stone-300"
            />
          </label>

          {passwordError && <div className="text-sm text-red-500 mb-3">{passwordError}</div>}

          <button
            type="submit"
            disabled={!username.trim() || !email.trim() || !!passwordError}
            className="w-full py-3 bg-gradient-to-r from-indigo-700 to-indigo-500 text-white rounded-lg font-medium disabled:opacity-60"
          >
            Sign in
          </button>
          </form>
        ) : (
          <form onSubmit={handleCreateSubmit}>
            <div className="mb-4 text-sm">Create account for <strong className="capitalize">{activeRole}</strong></div>
            <label className="block mb-3">
              <span className="text-sm text-stone-400">Username</span>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                placeholder="venkat"
                className="mt-1 block w-full rounded border px-3 py-2 bg-white text-black placeholder-stone-300"
              />
            </label>

            <label className="block mb-3">
              <span className="text-sm text-stone-400">Email</span>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="demo@gmail.com"
                className="mt-1 block w-full rounded border px-3 py-2 bg-white text-black placeholder-stone-300"
              />
            </label>

            <label className="block mb-3">
              <span className="text-sm text-stone-400">Password</span>
              <input
                type="password"
                value={password}
                onChange={e => {
                  setPassword(e.target.value);
                  setPasswordError(validatePassword(e.target.value));
                }}
                required
                placeholder=""
                className="mt-1 block w-full rounded border px-3 py-2 bg-white text-black placeholder-stone-300"
              />
            </label>

            {passwordError && <div className="text-sm text-red-500 mb-3">{passwordError}</div>}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={!username.trim() || !email.trim() || !!passwordError}
                className="flex-1 py-3 bg-gradient-to-r from-indigo-700 to-indigo-500 text-white rounded-lg font-medium disabled:opacity-60"
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="flex-1 py-3 bg-gray-600 text-white rounded-lg font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="text-center text-sm text-stone-400 mt-4">
          {!creating ? (
            <>New User? <button onClick={() => { setCreating(true); setPassword(''); setPasswordError(null); }} className="text-indigo-300">Create Account</button></>
          ) : (
            <>Have an account? <button onClick={() => setCreating(false)} className="text-indigo-300">Sign in</button></>
          )}
        </div>
      </div>
    </div>
  );
}
