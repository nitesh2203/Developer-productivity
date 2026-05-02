import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AuthPage({ mode = 'signin' }) {
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState(mode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setAuthMode(mode);
    setError('');
    setSuccess('');
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  }, [mode]);

  const isSignIn = authMode === 'signin';

  const apiBase = import.meta.env.VITE_API_BASE || (window.location.hostname === 'localhost' ? 'http://localhost:3001' : '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    if (!isSignIn) {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    const endpoint = `${apiBase}${isSignIn ? '/api/auth/signin' : '/api/auth/signup'}`;
    const payload = isSignIn ? { email, password } : { name, email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Unable to submit the form.');
        return;
      }

      setSuccess(data.message || (isSignIn ? 'Signed in successfully.' : 'Account created successfully.'));
      setTimeout(() => {
        navigate('/');
      }, 900);
    } catch (submitError) {
      console.error('Auth request failed:', submitError, 'endpoint:', endpoint);
      setError(`Unable to reach the authentication service. ${submitError.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-sky-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl bg-white/90 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 rounded-[2rem] shadow-2xl overflow-hidden backdrop-blur-md">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-8">
          <div className="relative px-8 py-12 lg:px-12 lg:py-16 bg-slate-900 text-white">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.2),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.2),_transparent_30%)] pointer-events-none"></div>
            <div className="relative z-10">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/70 text-sm font-medium text-cyan-200">
                  <span>🚀</span>
                  New productivity access
                </div>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                {isSignIn ? 'Welcome back' : 'Join DevMetrics'}
              </h1>
              <p className="mt-6 text-slate-300 leading-relaxed sm:text-lg">
                {isSignIn
                  ? 'Sign in to view developer metrics, actionable insights, and team performance dashboards.'
                  : 'Create an account to start tracking your team’s productivity and unlock actionable recommendations.'}
              </p>

              <div className="mt-10 space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <span className="mt-1">✅</span>
                  <span>Seamless navigation across team dashboards.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">🔒</span>
                  <span>Secure access with instant sign-in experience.</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">✨</span>
                  <span>Designed for managers and developers who want insights at a glance.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-8 py-10 lg:px-12 lg:py-16">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{isSignIn ? 'Sign In' : 'Create Account'}</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {isSignIn ? 'Enter your credentials to continue.' : 'Fill in your details to start your free trial.'}
                </p>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                {isSignIn ? (
                  <Link to="/signup" className="font-semibold text-sky-600 dark:text-cyan-400 hover:text-sky-700">
                    Sign Up
                  </Link>
                ) : (
                  <Link to="/signin" className="font-semibold text-sky-600 dark:text-cyan-400 hover:text-sky-700">
                    Sign In
                  </Link>
                )}
              </div>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {!isSignIn && (
                <label className="block">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Full name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-500/20"
                  />
                </label>
              )}
              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Email address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-500/20"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-500/20"
                />
              </label>
              {!isSignIn && (
                <label className="block">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Confirm password</span>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-500/20"
                  />
                </label>
              )}

              {error && (
                <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-200">
                  {error}
                </div>
              )}
              {success && (
                <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200">
                  {success} Redirecting...
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-3xl bg-gradient-to-r from-sky-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:from-sky-700 hover:to-cyan-600"
              >
                {isSignIn ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="mt-8 text-sm text-slate-500 dark:text-slate-400">
              {isSignIn ? (
                <p>
                  New here?{' '}
                  <Link to="/signup" className="font-semibold text-sky-600 dark:text-cyan-300 hover:text-sky-700">
                    Create an account
                  </Link>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <Link to="/signin" className="font-semibold text-sky-600 dark:text-cyan-300 hover:text-sky-700">
                    Sign in
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
