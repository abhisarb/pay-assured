import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '../api';
import { Building, User, MapPin, Phone, Mail, ArrowLeft } from 'lucide-react';

const CreateClient: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        client_name: '',
        company_name: '',
        city: '',
        contact_person: '',
        phone: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createClient(formData);
            navigate('/');
        } catch (error) {
            console.error('Error creating client:', error);
            alert('Failed to create client');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
                <h1 className="text-4xl font-bold text-white tracking-tight mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Add New Client</h1>
                <p className="text-slate-400 text-lg">Enter the business details to create a new client profile.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Company Details */}
                    <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center border border-white/10 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                                <Building className="h-5 w-5 text-cyan-400" />
                            </div>
                            Company Information
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Company Name</label>
                                <input
                                    type="text"
                                    name="company_name"
                                    required
                                    value={formData.company_name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all placeholder:text-slate-600 text-white"
                                    placeholder="e.g. Acme Corp"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Client Representative</label>
                                <input
                                    type="text"
                                    name="client_name"
                                    required
                                    value={formData.client_name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all placeholder:text-slate-600 text-white"
                                    placeholder="e.g. John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">City / Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        value={formData.city}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all placeholder:text-slate-600 text-white"
                                        placeholder="e.g. New York"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Details */}
                    <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center border border-white/10 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                                <User className="h-5 w-5 text-purple-400" />
                            </div>
                            Contact Details
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Contact Person</label>
                                <input
                                    type="text"
                                    name="contact_person"
                                    required
                                    value={formData.contact_person}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all placeholder:text-slate-600 text-white"
                                    placeholder="Primary contact name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all placeholder:text-slate-600 text-white"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-300 mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all placeholder:text-slate-600 text-white"
                                        placeholder="contact@company.com"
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
                        {loading ? 'Saving...' : 'Save Client'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateClient;
