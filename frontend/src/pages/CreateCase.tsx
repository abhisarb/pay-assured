import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCase, getClients, Client } from '../api';
import { Save, FileText, DollarSign, Calendar, AlignLeft } from 'lucide-react';

const CreateCase: React.FC = () => {
    const navigate = useNavigate();
    const [clients, setClients] = useState<Client[]>([]);
    const [formData, setFormData] = useState({
        client_id: '',
        invoice_number: '',
        invoice_amount: '',
        invoice_date: '',
        due_date: '',
        status: 'New',
        last_follow_up_notes: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const data = await getClients();
                setClients(data);
            } catch (error) {
                console.error('Error fetching clients:', error);
            }
        };
        fetchClients();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createCase({
                ...formData,
                client_id: Number(formData.client_id),
                invoice_amount: Number(formData.invoice_amount),
                status: formData.status as any
            });
            navigate('/');
        } catch (error) {
            console.error('Error creating case:', error);
            alert('Failed to create case');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-3xl mx-auto animate-slide-up">
            <div className="card p-8">
                <div className="mb-8 border-b border-slate-100 pb-4">
                    <h1 className="text-2xl font-bold text-slate-900">Create New Case</h1>
                    <p className="text-slate-500 mt-1">Register a new invoice recovery case.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="label-text">Select Client</label>
                        <select
                            name="client_id"
                            required
                            value={formData.client_id}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="">Choose a client...</option>
                            {clients.map(client => (
                                <option key={client.id} value={client.id}>
                                    {client.client_name} - {client.company_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <label className="label-text flex items-center">
                                <FileText className="w-4 h-4 mr-1 text-slate-400" /> Invoice Number
                            </label>
                            <input
                                type="text"
                                name="invoice_number"
                                required
                                value={formData.invoice_number}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="INV-001"
                            />
                        </div>
                        <div>
                            <label className="label-text flex items-center">
                                <DollarSign className="w-4 h-4 mr-1 text-slate-400" /> Amount
                            </label>
                            <input
                                type="number"
                                name="invoice_amount"
                                required
                                step="0.01"
                                value={formData.invoice_amount}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="0.00"
                            />
                        </div>
                        <div>
                            <label className="label-text flex items-center">
                                <Calendar className="w-4 h-4 mr-1 text-slate-400" /> Invoice Date
                            </label>
                            <input
                                type="date"
                                name="invoice_date"
                                required
                                value={formData.invoice_date}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="label-text flex items-center">
                                <Calendar className="w-4 h-4 mr-1 text-slate-400" /> Due Date
                            </label>
                            <input
                                type="date"
                                name="due_date"
                                required
                                value={formData.due_date}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label-text flex items-center">
                            <AlignLeft className="w-4 h-4 mr-1 text-slate-400" /> Initial Notes
                        </label>
                        <textarea
                            name="last_follow_up_notes"
                            rows={3}
                            value={formData.last_follow_up_notes}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="Any initial context or notes..."
                        />
                    </div>

                    <div className="flex justify-end pt-6 border-t border-slate-100">
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="mr-3 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            {loading ? 'Creating...' : 'Create Case'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateCase;
