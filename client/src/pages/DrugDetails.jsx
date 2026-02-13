import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDrug } from '../services/api';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const DrugDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { toast } = useToast();
    const [drug, setDrug] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDrug = async () => {
            try {
                const response = await getDrug(id);
                setDrug(response.data);
            } catch (err) {
                setError(err.response?.status === 404 ? 'Drug not found.' : 'Failed to fetch drug details.');
            } finally {
                setLoading(false);
            }
        };
        fetchDrug();
    }, [id]);

    if (loading) return <Spinner />;
    if (error) return <div className="max-w-2xl mx-auto"><Alert message={error} /></div>;
    if (!drug) return null;

    return (
        <div className="max-w-4xl mx-auto">
            <Link
                to="/"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm font-medium transition-colors"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to list
            </Link>

            <div className="rounded-xl overflow-hidden bg-[#1a1a2e] border border-[#2a2a40] flex flex-col md:flex-row">
                <div className="w-full md:w-2/5 bg-[#16162a] flex items-center justify-center p-8 min-h-[280px]">
                    {drug.image && drug.image.trim() !== '' ? (
                        <img
                            src={drug.image}
                            alt={drug.name}
                            className="max-w-full max-h-64 object-contain"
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
                        <svg className="w-20 h-20 mb-2 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                        <span className="text-sm">{drug.name}</span>
                    </div>
                </div>
                <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <h1 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide mb-2">
                        {drug.name}
                    </h1>
                    <p className="text-sky-400 text-xl font-semibold mb-6">
                        {Math.max(0, Math.round(Number(drug.price) || 0))} EGP
                    </p>
                    {drug.description ? (
                        <p className="text-gray-300 leading-relaxed mb-8">{drug.description}</p>
                    ) : (
                        <p className="text-gray-500 italic mb-8">No description.</p>
                    )}
                    <div className="mt-auto flex flex-wrap gap-3">
                        <button
                            type="button"
                            onClick={() => { addToCart(drug, 1); toast(`${drug.name} added to cart`, 'success'); }}
                            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 text-white font-semibold py-2.5 px-4 hover:bg-emerald-600 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            Add to cart
                        </button>
                        <Link
                            to={`/drugs/${id}/edit`}
                            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 text-white font-semibold py-2.5 px-4 hover:bg-sky-600 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit drug
                        </Link>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 rounded-lg bg-[#2a2a40] text-gray-300 font-medium py-2.5 px-4 hover:bg-[#3a3a50] hover:text-white transition-colors"
                        >
                            Back to list
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DrugDetails;
