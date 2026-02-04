import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCase, getClients, Client } from '../api';
import { FileText, Calendar, AlignLeft, ArrowLeft } from 'lucide-react';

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
        <div className="p-10 max-w-5xl mx-auto font-sans text-slate-100">
            <button
                onClick={() => navigate('/')}
                className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-cyan-400 mb-8 transition-colors group"
            >
                <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Dashboard
            </button>

            <div className="mb-10">
                <h1 className="text-4xl font-bold text-white tracking-tight mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Create New Case</h1>
                <p className="text-slate-400 text-lg">Register a new invoice recovery case.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Case Info */}
                    <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center border border-white/10 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                                <FileText className="h-5 w-5 text-cyan-400" />
                            </div>
                            Invoice Details
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Select Client</label>
                                <select
                                    name="client_id"
                                    required
                                    value={formData.client_id}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all appearance-none text-white"
                                >
                                    <option value="" className="bg-slate-900">Choose a client...</option>
                                    {clients.map(client => (
                                        <option key={client.id} value={client.id} className="bg-slate-900">
                                            {client.client_name} - {client.company_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Invoice Number</label>
                                <input
                                    type="text"
                                    name="invoice_number"
                                    required
                                    value={formData.invoice_number}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all placeholder:text-slate-600 text-white"
                                    placeholder="INV-001"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Amount</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">$</span>
                                    <input
                                        type="number"
                                        name="invoice_amount"
                                        required
                                        step="0.01"
                                        value={formData.invoice_amount}
                                        onChange={handleChange}
                                        className="w-full pl-8 pr-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all placeholder:text-slate-600 text-white"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline & Notes */}
                    <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center border border-white/10 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                                <Calendar className="h-5 w-5 text-amber-400" />
                            </div>
                            Timeline & Notes
                        </h3>

                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Invoice Date</label>
                                    <input
                                        type="date"
                                        name="invoice_date"
                                        required
                                        value={formData.invoice_date}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-amber-500/50 focus:shadow-[0_0_15px_rgba(245,158,11,0.2)] transition-all text-white [color-scheme:dark]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-300 mb-2">Due Date</label>
                                    <input
                                        type="date"
                                        name="due_date"
                                        required
                                        value={formData.due_date}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-amber-500/50 focus:shadow-[0_0_15px_rgba(245,158,11,0.2)] transition-all text-white [color-scheme:dark]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Initial Notes</label>
                                <div className="relative">
                                    <AlignLeft className="absolute left-4 top-4 h-5 w-5 text-slate-500" />
                                    <textarea
                                        name="last_follow_up_notes"
                                        rows={4}
                                        value={formData.last_follow_up_notes}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-amber-500/50 focus:shadow-[0_0_15px_rgba(245,158,11,0.2)] transition-all resize-none placeholder:text-slate-600 text-white"
                                        placeholder="Any initial context..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-4 pt-6 border-t border-white/10">
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="px-8 py-3 text-sm font-semibold text-slate-400 hover:text-white bg-transparent hover:bg-white/5 rounded-full transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-10 py-3 text-sm font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 border border-cyan-400/20"
                    >
                        {loading ? 'Creating...' : 'Create Case'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateCase;
