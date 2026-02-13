import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Layout = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { getCartCount } = useCart();
    const isHome = location.pathname === '/' || location.pathname === '/drugs';
    const isAdd = location.pathname === '/add';
    const isCart = location.pathname === '/cart';

    const navLink = (to, label, active) => (
        <Link
            to={to}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                active
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25'
                    : 'text-gray-400 hover:bg-[#2f2f50] hover:text-white'
            }`}
        >
            {label}
        </Link>
    );

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <div className="min-h-screen bg-[#0f0f1a] text-white font-sans">
            {/* Navbar */}
            <header className="sticky top-0 z-40 border-b border-[#2a2a40] bg-[#0f0f1a]/95 backdrop-blur-md">
                <div className="container mx-auto px-4 sm:px-6">
                    <nav className="flex items-center justify-between h-16">
                        <Link to="/" className="flex items-center gap-2 text-white hover:opacity-90 transition-opacity">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white font-bold text-sm">D</span>
                            <span className="font-bold text-lg tracking-tight">Drug Manager</span>
                        </Link>
                        <div className="flex items-center gap-2">
                            {navLink('/', 'Home', isHome)}
                            {navLink('/add', 'Add Drug', isAdd)}
                            <Link
                                to="/cart"
                                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all flex items-center gap-2 ${
                                    isCart ? 'bg-sky-500 text-white' : 'text-gray-400 hover:bg-[#2f2f50] hover:text-white'
                                }`}
                            >
                                Cart
                                {getCartCount() > 0 && (
                                    <span className="bg-sky-400 text-sky-900 text-xs font-bold min-w-[1.25rem] h-5 px-1.5 rounded-full flex items-center justify-center">
                                        {getCartCount()}
                                    </span>
                                )}
                            </Link>
                            <span className="text-gray-500 text-sm hidden sm:inline">{user?.email}</span>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-400 hover:bg-[#2f2f50] hover:text-white transition-all"
                            >
                                Logout
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero - only on home */}
            {isHome && (
                <section className="border-b border-[#2a2a40] bg-gradient-to-b from-[#16162a] to-[#0f0f1a] py-12 sm:py-16">
                    <div className="container mx-auto px-4 sm:px-6 text-center">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
                            Browse & Manage Drugs
                        </h1>
                        <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
                            View inventory, add new entries, and keep your drug list up to date.
                        </p>
                    </div>
                </section>
            )}

            {/* Page Content */}
            <main className="container mx-auto px-4 sm:px-6 py-8 pb-20">
                {children}
            </main>
        </div>
    );
};

export default Layout;
