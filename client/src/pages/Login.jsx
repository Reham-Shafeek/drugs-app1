import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/Alert';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            const result = await login(email, password);
            if (result.success) {
                navigate('/', { replace: true });
            } else {
                setError(result.message || 'Invalid credentials.');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="rounded-xl bg-[#1a1a2e] border border-[#2a2a40] p-8">
                    <h1 className="text-2xl font-bold text-white text-center mb-2">Sign in</h1>
                    <p className="text-gray-500 text-sm text-center mb-6">
                        Use your credentials to access the app.
                    </p>
                    <Alert message={error} />
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-gray-400 text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="admin@test.com"
                                className="w-full px-4 py-2.5 rounded-lg bg-[#0f0f1a] border border-[#2a2a40] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                                autoComplete="email"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-sm font-medium mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="••••••••"
                                className="w-full px-4 py-2.5 rounded-lg bg-[#0f0f1a] border border-[#2a2a40] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                                autoComplete="current-password"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full py-2.5 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {submitting ? 'Signing in…' : 'Sign in'}
                        </button>
                    </form>
                    <p className="text-gray-500 text-xs text-center mt-4">
                        Demo: admin@test.com / 123456
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
