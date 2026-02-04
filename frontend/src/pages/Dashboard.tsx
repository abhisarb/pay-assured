import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCases, Case } from '../api';
import { Plus, Briefcase, DollarSign, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
    const [cases, setCases] = useState<Case[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchCases();
    }, []);

    const fetchCases = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getCases();
            setCases(data);
        } catch (error) {
            console.error('Error fetching cases:', error);
            setError('Failed to load cases');
            setCases([]);
        } finally {
            setLoading(false);
        }
    };

    const totalCases = cases.length;
    const totalAmount = cases.reduce((acc, c) => acc + Number(c.invoice_amount), 0);
    const pendingCases = cases.filter(c => c.status !== 'Closed').length;

    return (
        <div className="p-12 max-w-[1600px] mx-auto font-sans text-slate-100">
            {/* Page Title */}
            <div className="mb-12">
                <h1 className="text-5xl font-bold text-white tracking-tight">Dashboard</h1>
            </div>

            {/* Stats Cards with Gradient Borders */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {/* Total Cases - Blue Border */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 rounded-3xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative bg-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-blue-500/50">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-blue-400/30">
                                <Briefcase className="h-8 w-8 text-blue-400" />
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm font-medium mb-2 text-center"># Total Cases</p>
                        <p className="text-6xl font-bold text-white tracking-tight text-center">{totalCases}</p>
                    </div>
                </div>

                {/* Total Amount - Purple/Pink Border */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 rounded-3xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative bg-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-purple-500/50">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center border border-purple-400/30">
                                <DollarSign className="h-8 w-8 text-purple-400" />
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm font-medium mb-2 text-center">Total Amount</p>
                        <p className="text-6xl font-bold text-white tracking-tight text-center">${totalAmount.toLocaleString()}</p>
                    </div>
                </div>

                {/* Pending - Blue Border */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-3xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative bg-slate-950/90 backdrop-blur-xl rounded-3xl p-8 border border-blue-500/50">
                        <div className="flex items-center justify-center mb-6">
                            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-blue-400/30">
                                <Clock className="h-8 w-8 text-blue-400" />
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm font-medium mb-2 text-center">Pending</p>
                        <p className="text-6xl font-bold text-white tracking-tight text-center">{pendingCases}</p>
                    </div>
                </div>
            </div>

            {/* Recent Cases Section */}
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold text-white tracking-tight">Recent Cases</h2>
                    <Link
                        to="/create-case"
                        className="relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full font-bold text-base border border-pink-400/30">
                            <Plus className="h-5 w-5 mr-2" />
                            New Case
                        </div>
                    </Link>
                </div>

                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl"></div>
                    <div className="relative bg-slate-950/60 backdrop-blur-xl border border-blue-500/30 rounded-3xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead>
                                    <tr className="border-b border-blue-500/20">
                                        <th className="px-8 py-6 text-left text-sm font-semibold text-cyan-400">Client Details</th>
                                        <th className="px-8 py-6 text-left text-sm font-semibold text-cyan-400">Invoice Info</th>
                                        <th className="px-8 py-6 text-left text-sm font-semibold text-cyan-400">Amount</th>
                                        <th className="px-8 py-6 text-left text-sm font-semibold text-cyan-400">Due Date</th>
                                        <th className="px-8 py-6 text-left text-sm font-semibold text-cyan-400">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-blue-500/10">
                                    {loading ? (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-12 text-center text-slate-400">
                                                Loading cases...
                                            </td>
                                        </tr>
                                    ) : cases.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-12 text-center text-slate-400">
                                                No cases found.
                                            </td>
                                        </tr>
                                    ) : (
                                        cases.map((c) => (
                                            <tr key={c.id} className="hover:bg-blue-500/5 transition-colors">
                                                <td className="px-8 py-6">
                                                    <div className="font-medium text-white text-base">{c.client?.company_name}</div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <div className="text-base text-white">{c.invoice_number}</div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <div className="font-semibold text-white text-base">${Number(c.invoice_amount).toLocaleString()}</div>
                                                </td>
                                                <td className="px-8 py-6 text-base text-white">
                                                    {new Date(c.due_date).toLocaleDateString()}
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold ${c.status === 'Closed'
                                                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                                                        : c.status === 'New'
                                                            ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
                                                            : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                                                        }`}>
                                                        {c.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
