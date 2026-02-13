import React, { useEffect, useState } from 'react';
import { getDrugs, deleteDrug } from '../services/api';
import DrugCard from '../components/DrugCard';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { useToast } from '../context/ToastContext';

const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest first' },
    { value: 'oldest', label: 'Oldest first' },
    { value: 'name-az', label: 'Name A–Z' },
    { value: 'name-za', label: 'Name Z–A' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
];

const Home = () => {
    const [drugs, setDrugs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('newest');
    const [deleteTarget, setDeleteTarget] = useState(null);
    const { toast } = useToast();

    useEffect(() => {
        const fetchDrugs = async () => {
            try {
                const response = await getDrugs();
                setDrugs(response.data);
            } catch (err) {
                setError('Failed to fetch drugs. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDrugs();
    }, []);

    const handleDeleteRequest = (drug) => setDeleteTarget(drug);
    const handleDeleteCancel = () => setDeleteTarget(null);

    const handleDeleteConfirm = async () => {
        if (!deleteTarget) return;
        try {
            await deleteDrug(deleteTarget.id);
            setDrugs((prev) => prev.filter((d) => d.id !== deleteTarget.id));
            toast(`${deleteTarget.name} deleted.`, 'success');
        } catch (err) {
            toast('Failed to delete drug.', 'error');
            console.error(err);
        }
        setDeleteTarget(null);
    };

    const filtered = React.useMemo(() => {
        let list = drugs;
        if (search.trim()) {
            const q = search.trim().toLowerCase();
            list = list.filter(
                (d) =>
                    (d.name && d.name.toLowerCase().includes(q)) ||
                    (d.description && d.description.toLowerCase().includes(q))
            );
        }
        return list;
    }, [drugs, search]);

    const sorted = React.useMemo(() => {
        const list = [...filtered];
        switch (sort) {
            case 'oldest':
                break;
            case 'newest':
                list.reverse();
                break;
            case 'name-az':
                list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
                break;
            case 'name-za':
                list.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
                break;
            case 'price-low':
                list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
                break;
            case 'price-high':
                list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
                break;
            default:
                break;
        }
        return list;
    }, [filtered, sort]);

    if (loading) return <Spinner />;
    if (error) return <div className="max-w-2xl mx-auto"><Alert message={error} /></div>;

    return (
        <div className="max-w-7xl mx-auto">
            {/* Search & Sort */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </span>
                    <input
                        type="search"
                        placeholder="Search by name or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#1a1a2e] border border-[#2a2a40] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                </div>
                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="px-4 py-2.5 rounded-lg bg-[#1a1a2e] border border-[#2a2a40] text-gray-200 focus:outline-none focus:ring-2 focus:ring-sky-500 sm:w-48"
                >
                    {SORT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            <p className="text-gray-500 text-sm mb-6">
                {sorted.length === drugs.length
                    ? `${drugs.length} drug${drugs.length !== 1 ? 's' : ''}`
                    : `${sorted.length} of ${drugs.length} drug${drugs.length !== 1 ? 's' : ''} matching "${search}"`}
            </p>

            {sorted.length === 0 ? (
                <div className="text-center py-16 px-4 rounded-xl bg-[#1a1a2e] border border-[#2a2a40]">
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#2a2a40] text-gray-500 mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                    </div>
                    <h2 className="text-lg font-semibold text-white mb-1">
                        {drugs.length === 0 ? 'No drugs yet' : 'No matches'}
                    </h2>
                    <p className="text-gray-500 text-sm max-w-sm mx-auto">
                        {drugs.length === 0
                            ? 'Add your first drug using the "Add Drug" button above.'
                            : 'Try a different search or sort.'}
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {sorted.map((drug) => (
                        <DrugCard
                            key={drug.id}
                            drug={drug}
                            onDelete={handleDeleteRequest}
                        />
                    ))}
                </div>
            )}

            <DeleteConfirmModal
                isOpen={!!deleteTarget}
                title="Delete drug?"
                message={deleteTarget ? `"${deleteTarget.name}" will be permanently removed.` : ''}
                onConfirm={handleDeleteConfirm}
                onCancel={handleDeleteCancel}
            />
        </div>
    );
};

export default Home;
