import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCase, updateCase, Case } from '../api';
import { Save, ArrowLeft, Building, Mail, Phone, Calendar, DollarSign, FileText } from 'lucide-react';

const CaseDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [caseData, setCaseData] = useState<Case | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [notes, setNotes] = useState('');
    const [status, setStatus] = useState('');

    useEffect(() => {
        if (id) fetchCase(Number(id));
    }, [id]);

    const fetchCase = async (caseId: number) => {
        try {
            const data = await getCase(caseId);
            setCaseData(data);
            setNotes(data.last_follow_up_notes || '');
            setStatus(data.status);
        } catch (error) {
            console.error('Error fetching case:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        if (!caseData) return;
        setSaving(true);
        try {
            await updateCase(caseData.id, {
                status: status as any,
                last_follow_up_notes: notes
            });
            alert('Case updated successfully');
            fetchCase(caseData.id);
        } catch (error) {
            console.error('Error updating case:', error);
            alert('Failed to update case');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
    );

    if (!caseData) return <div className="text-center py-10 text-slate-500">Case not found</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <button
                onClick={() => navigate('/')}
                className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors"
            >
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Dashboard
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card overflow-hidden">
                        <div className="bg-gradient-to-r from-primary-600 to-primary-800 px-6 py-8 text-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-2xl font-bold">Invoice #{caseData.invoice_number}</h1>
                                    <p className="text-primary-100 mt-1">Due Date: {new Date(caseData.due_date).toLocaleDateString()}</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium border border-white/10">
                                    {caseData.status}
                                </div>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <p className="text-sm text-slate-500 mb-1 flex items-center"><DollarSign className="w-4 h-4 mr-1" /> Invoice Amount</p>
                                    <p className="text-2xl font-bold text-slate-900">${Number(caseData.invoice_amount).toLocaleString()}</p>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <p className="text-sm text-slate-500 mb-1 flex items-center"><Calendar className="w-4 h-4 mr-1" /> Invoice Date</p>
                                    <p className="text-lg font-semibold text-slate-900">{new Date(caseData.invoice_date).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Update Progress</h3>

                                <div>
                                    <label className="label-text">Current Status</label>
                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                        className="input-field"
                                    >
                                        <option value="New">New</option>
                                        <option value="In Follow-up">In Follow-up</option>
                                        <option value="Partially Paid">Partially Paid</option>
                                        <option value="Closed">Closed</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="label-text">Follow-up Notes</label>
                                    <textarea
                                        rows={6}
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        className="input-field font-mono text-sm"
                                        placeholder="Log your interactions here..."
                                    />
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button
                                        onClick={handleUpdate}
                                        disabled={saving}
                                        className="btn-primary w-full sm:w-auto justify-center"
                                    >
                                        <Save className="h-4 w-4 mr-2" />
                                        {saving ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="card p-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                            <Building className="w-5 h-5 mr-2 text-primary-600" />
                            Client Details
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Client Name</p>
                                <p className="text-slate-900 font-medium">{caseData.client?.client_name}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Company</p>
                                <p className="text-slate-900">{caseData.client?.company_name}</p>
                            </div>
                            <div className="pt-4 border-t border-slate-100 space-y-3">
                                <div className="flex items-center text-sm text-slate-600">
                                    <Mail className="w-4 h-4 mr-2 text-slate-400" />
                                    {caseData.client?.email}
                                </div>
                                <div className="flex items-center text-sm text-slate-600">
                                    <Phone className="w-4 h-4 mr-2 text-slate-400" />
                                    {caseData.client?.phone}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CaseDetails;
