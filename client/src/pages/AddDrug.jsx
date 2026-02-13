import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addDrug } from '../services/api';
import Alert from '../components/Alert';
import { useToast } from '../context/ToastContext';

const AddDrug = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        image: '',
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await addDrug({
                ...formData,
                price: Math.max(0, Math.round(parseFloat(formData.price) || 0)),
            });
            toast('Drug added successfully.', 'success');
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to add drug.');
        }
    };

    return (
        <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Add New Drug</h2>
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
                            placeholder="e.g. Paracetamol"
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
                            placeholder="0"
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
                            placeholder="Optional description"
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
                            placeholder="https://..."
                            className="w-full px-4 py-2.5 rounded-lg bg-[#0f0f1a] border border-[#2a2a40] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2.5 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600 transition-colors mt-2"
                    >
                        Add Drug
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddDrug;
