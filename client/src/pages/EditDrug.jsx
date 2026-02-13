import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDrug, updateDrug } from '../services/api';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';
import { useToast } from '../context/ToastContext';

const EditDrug = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        image: '',
    });

    useEffect(() => {
        const fetchDrug = async () => {
            try {
                const response = await getDrug(id);
                const d = response.data;
                setFormData({
                    name: d.name || '',
                    price: d.price != null ? String(d.price) : '',
                    description: d.description || '',
                    image: d.image || '',
                });
            } catch (err) {
                setError(err.response?.status === 404 ? 'Drug not found.' : 'Failed to load drug.');
            } finally {
                setLoading(false);
            }
        };
        fetchDrug();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await updateDrug(id, {
                ...formData,
                price: Math.max(0, Math.round(parseFloat(formData.price) || 0)),
            });
            toast('Drug updated successfully.', 'success');
            navigate(`/drugs/${id}`);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to update drug.');
        }
    };

    if (loading) return <Spinner />;

    return (
        <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Edit Drug</h2>
            <div className="p-6 rounded-xl bg-[#1a1a2e] border border-[#2a2a40]">
                <Alert message={error} />
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <label className="block text-gray-400 text-sm font-medium mb-1">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2.5 rounded-lg bg-[#0f0f1a] border border-[#2a2a40] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm font-medium mb-1">Price (EGP)</label>
                        <input
                            type="number"
                            name="price"
                            step="1"
                            min="0"
                            value={formData.price}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2.5 rounded-lg bg-[#0f0f1a] border border-[#2a2a40] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm font-medium mb-1">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            className="w-full px-4 py-2.5 rounded-lg bg-[#0f0f1a] border border-[#2a2a40] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent resize-y"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm font-medium mb-1">Image URL</label>
                        <input
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 rounded-lg bg-[#0f0f1a] border border-[#2a2a40] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button
                            type="submit"
                            className="flex-1 py-2.5 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600 transition-colors"
                        >
                            Save changes
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate(`/drugs/${id}`)}
                            className="px-4 py-2.5 rounded-lg bg-[#2a2a40] text-gray-300 hover:bg-[#3a3a50] font-medium transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditDrug;
