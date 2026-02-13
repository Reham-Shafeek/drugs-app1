import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const Cart = () => {
    const { items, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart } = useCart();
    const { toast } = useToast();
    const total = getCartTotal();
    const count = getCartCount();

    const handleClear = () => {
        clearCart();
        toast('Cart cleared.', 'info');
    };

    if (items.length === 0) {
        return (
            <div className="max-w-2xl mx-auto text-center py-16">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#2a2a40] text-gray-500 mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                </div>
                <h2 className="text-xl font-semibold text-white mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-6">Add drugs from the home or detail page.</p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-500 text-white font-semibold py-2.5 px-4 hover:bg-sky-600 transition-colors"
                >
                    Browse drugs
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-white">Cart ({count} item{count !== 1 ? 's' : ''})</h1>
                <button
                    type="button"
                    onClick={handleClear}
                    className="text-sm text-gray-400 hover:text-red-400 transition-colors"
                >
                    Clear cart
                </button>
            </div>

            <div className="space-y-4 mb-8">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-[#1a1a2e] border border-[#2a2a40]"
                    >
                        <div className="flex-shrink-0 w-full sm:w-24 h-24 bg-[#16162a] rounded-lg flex items-center justify-center overflow-hidden">
                            {item.image && item.image.trim() !== '' ? (
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-contain"
                                    onError={(e) => { e.target.style.display = 'none'; }}
                                />
                            ) : (
                                <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                </svg>
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <Link to={`/drugs/${item.id}`} className="font-semibold text-white hover:text-sky-400 transition-colors">
                                {item.name}
                            </Link>
                            <p className="text-sky-400 text-sm mt-0.5">
                                {Math.max(0, Math.round(Number(item.price) || 0))} EGP each
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center rounded-lg bg-[#0f0f1a] border border-[#2a2a40]">
                                <button
                                    type="button"
                                    onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                                    className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white"
                                >
                                    −
                                </button>
                                <span className="w-10 text-center text-white font-medium">{item.quantity}</span>
                                <button
                                    type="button"
                                    onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                                    className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-white"
                                >
                                    +
                                </button>
                            </div>
                            <span className="text-white font-semibold w-20 text-right">
                                {Math.max(0, Math.round((Number(item.price) || 0) * (item.quantity || 1)))} EGP
                            </span>
                            <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                                title="Remove"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="rounded-xl bg-[#1a1a2e] border border-[#2a2a40] p-6">
                <div className="flex items-center justify-between text-lg">
                    <span className="text-gray-400">Total</span>
                    <span className="text-2xl font-bold text-sky-400">{Math.round(total)} EGP</span>
                </div>
                <p className="text-gray-500 text-sm mt-2">Cart is stored locally. Checkout is not implemented.</p>
            </div>
        </div>
    );
};

export default Cart;
