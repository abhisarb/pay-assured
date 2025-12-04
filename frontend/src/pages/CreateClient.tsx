import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '../api';
import { Save, User, Building, MapPin, Phone, Mail, UserCircle } from 'lucide-react';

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
        <div className="max-w-3xl mx-auto animate-slide-up">
            <div className="card p-8">
                <div className="mb-8 border-b border-slate-100 pb-4">
                    <h1 className="text-2xl font-bold text-slate-900">Add New Client</h1>
                    <p className="text-slate-500 mt-1">Enter the details of the new client to track their invoices.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="group">
                            <label className="label-text flex items-center">
                                <User className="w-4 h-4 mr-1 text-slate-400" /> Client Name
                            </label>
                            <input
                                type="text"
                                name="client_name"
                                required
                                value={formData.client_name}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g. John Doe"
                            />
                        </div>
                        <div>
                            <label className="label-text flex items-center">
                                <Building className="w-4 h-4 mr-1 text-slate-400" /> Company Name
                            </label>
                            <input
                                type="text"
                                name="company_name"
                                required
                                value={formData.company_name}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g. Acme Corp"
                            />
                        </div>
                        <div>
                            <label className="label-text flex items-center">
                                <MapPin className="w-4 h-4 mr-1 text-slate-400" /> City
                            </label>
                            <input
                                type="text"
                                name="city"
                                required
                                value={formData.city}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g. New York"
                            />
                        </div>
                        <div>
                            <label className="label-text flex items-center">
                                <UserCircle className="w-4 h-4 mr-1 text-slate-400" /> Contact Person
                            </label>
                            <input
                                type="text"
                                name="contact_person"
                                required
                                value={formData.contact_person}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="Primary contact name"
                            />
                        </div>
                        <div>
                            <label className="label-text flex items-center">
                                <Phone className="w-4 h-4 mr-1 text-slate-400" /> Phone
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>
                        <div>
                            <label className="label-text flex items-center">
                                <Mail className="w-4 h-4 mr-1 text-slate-400" /> Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="contact@company.com"
                            />
                        </div>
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
                            {loading ? 'Saving...' : 'Save Client'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateClient;
