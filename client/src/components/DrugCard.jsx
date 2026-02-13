import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const DrugCard = ({ drug, onDelete }) => {
    const { addToCart } = useCart();
    const { toast } = useToast();

    const handleDelete = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (onDelete) onDelete(drug);
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(drug, 1);
        toast(`${drug.name} added to cart`, 'success');
    };

    return (
        <div className="group h-full flex flex-col rounded-xl overflow-hidden bg-[#1a1a2e] border border-[#2a2a40] hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300">
            <Link to={`/drugs/${drug.id}`} className="flex flex-col flex-1 min-h-0">
                <div className="p-4 pb-2">
                    <h3 className="font-bold text-white uppercase tracking-wide text-sm mb-2 line-clamp-2 group-hover:text-sky-400 transition-colors">
                        {drug.name}
                    </h3>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-sky-500/20 text-sky-400 text-xs font-semibold">
                        {Math.max(0, Math.round(Number(drug.price) || 0))} EGP
                    </span>
                </div>
                <div className="flex-1 min-h-[140px] flex items-center justify-center p-4 bg-[#16162a]">
                    {drug.image && drug.image.trim() !== '' ? (
                        <img
                            src={drug.image}
                            alt={drug.name}
                            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.style.display = 'none';
                                if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                    ) : null}
                    <div
                        className="flex flex-col items-center justify-center text-gray-500"
                        style={{ display: drug.image && drug.image.trim() !== '' ? 'none' : 'flex' }}
                    >
                        <svg className="w-12 h-12 mb-1 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                        <span className="text-xs font-medium">{drug.name}</span>
                    </div>
                </div>
            </Link>
            <div className="p-4 pt-2 flex flex-wrap gap-2">
                <Link
                    to={`/drugs/${drug.id}`}
                    className="flex-1 min-w-0 text-center rounded-lg bg-sky-500 text-white text-sm font-semibold py-2 px-3 hover:bg-sky-600 transition-colors"
                >
                    Details
                </Link>
                <button
                    type="button"
                    onClick={handleAddToCart}
                    className="rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 text-sm font-semibold py-2 px-3 transition-colors"
                    title="Add to cart"
                >
                    Cart +
                </button>
                {onDelete && (
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 text-sm font-semibold py-2 px-3 transition-colors"
                        title="Delete"
                    >
                        Delete
                    </button>
                )}
            </div>
        </div>
    );
};

export default DrugCard;
