import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCase, updateCase, Case } from '../api';
import { ArrowLeft, RefreshCw, Building, Mail, Phone, Calendar } from 'lucide-react';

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
            <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
        </div>
    );

    if (!caseData) return (
        <div className="text-center text-slate-400 py-12">Case not found</div>
    );

    return (
        <div className="p-10 max-w-6xl mx-auto font-sans text-slate-100">
            <button
                onClick={() => navigate('/')}
                className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-cyan-400 mb-8 transition-colors group"
            >
                <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Dashboard
            </button>

            {/* Header Card */}
            <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                <div>
                    <div className="flex items-center gap-4 mb-2">
                        <h1 className="text-3xl font-bold text-white tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Invoice #{caseData.invoice_number}</h1>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${caseData.status === 'Closed'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                                : caseData.status === 'New'
                                    ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.2)]'
                                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                            }`}>
                            {caseData.status}
                        </span>
                    </div>
                    <p className="text-slate-400 text-sm font-medium">Created on {new Date(caseData.invoice_date).toLocaleDateString()}</p>
                </div>

                <div className="flex items-center gap-10">
                    <div className="text-right">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Total Amount</p>
                        <p className="text-3xl font-bold text-white tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">${Number(caseData.invoice_amount).toLocaleString()}</p>
                    </div>
                    <div className="h-12 w-[1px] bg-white/10 hidden md:block"></div>
                    <div className="text-right hidden md:block">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Due Date</p>
                        <p className="text-xl font-bold text-slate-200">{new Date(caseData.due_date).toLocaleDateString()}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Update Progress */}
                <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 h-fit shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                    <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center border border-white/10 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                            <RefreshCw className="h-5 w-5 text-cyan-400" />
                        </div>
                        Update Progress
                    </h3>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Current Status</label>
                            <div className="relative">
                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all appearance-none font-medium text-white"
                                >
                                    <option value="New" className="bg-slate-900">New</option>
                                    <option value="In Follow-up" className="bg-slate-900">In Follow-up</option>
                                    <option value="Partially Paid" className="bg-slate-900">Partially Paid</option>
                                    <option value="Closed" className="bg-slate-900">Closed</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-300 mb-2">Follow-up Notes</label>
                            <textarea
                                rows={6}
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-950/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all resize-none placeholder:text-slate-600 text-white"
                                placeholder="Enter details about your interaction with the client..."
                            />
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                onClick={handleUpdate}
                                disabled={saving}
                                className="px-10 py-3 text-sm font-bold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all disabled:opacity-50 active:scale-95 border border-cyan-400/20"
                            >
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Client Details */}
                <div className="lg:col-span-1 bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 h-fit shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                    <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center border border-white/10 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                            <Building className="h-5 w-5 text-purple-400" />
                        </div>
                        Client Details
                    </h3>

                    <div className="space-y-6">
                        <div className="p-5 bg-slate-950/30 rounded-xl border border-white/5">
                            <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-bold">Company</p>
                            <p className="text-white font-semibold text-lg">{caseData.client?.company_name}</p>
                        </div>

                        <div className="p-5 bg-slate-950/30 rounded-xl border border-white/5">
                            <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-bold">Contact Person</p>
                            <p className="text-white font-semibold flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-400 font-bold border border-white/10">
                                    {caseData.client?.client_name.charAt(0)}
                                </span>
                                {caseData.client?.client_name}
                            </p>
                        </div>

                        <div className="p-5 bg-slate-950/30 rounded-xl border border-white/5">
                            <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-bold">Email</p>
                            <p className="text-white font-semibold flex items-center gap-3 truncate">
                                <Mail className="h-4 w-4 text-slate-500" />
                                <span className="truncate">{caseData.client?.email}</span>
                            </p>
                        </div>

                        <div className="p-5 bg-slate-950/30 rounded-xl border border-white/5">
                            <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-bold">Phone</p>
                            <p className="text-white font-semibold flex items-center gap-3">
                                <Phone className="h-4 w-4 text-slate-500" />
                                {caseData.client?.phone}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CaseDetails;
