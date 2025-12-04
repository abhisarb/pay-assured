import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCases, Case } from '../api';
import { Filter, ArrowUpDown, AlertCircle, Clock, DollarSign, FileText } from 'lucide-react';

const Dashboard: React.FC = () => {
    const [cases, setCases] = useState<Case[]>([]);
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCases();
    }, [statusFilter, sortOrder]);

    const fetchCases = async () => {
        setLoading(true);
        try {
            const data = await getCases(statusFilter || undefined, sortOrder);
            setCases(data);
        } catch (error) {
            console.error('Error fetching cases:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles = {
            'New': 'bg-blue-50 text-blue-700 ring-blue-600/20',
            'In Follow-up': 'bg-amber-50 text-amber-700 ring-amber-600/20',
            'Partially Paid': 'bg-purple-50 text-purple-700 ring-purple-600/20',
            'Closed': 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
        };
        const defaultStyle = 'bg-slate-50 text-slate-700 ring-slate-600/20';

        return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${styles[status as keyof typeof styles] || defaultStyle}`}>
                {status}
            </span>
        );
    };

    const stats = [
        { name: 'Total Cases', value: cases.length, icon: FileText, color: 'text-slate-600', bg: 'bg-slate-100' },
        { name: 'Total Amount', value: `$${cases.reduce((acc, c) => acc + Number(c.invoice_amount), 0).toLocaleString()}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-100' },
        { name: 'Pending', value: cases.filter(c => c.status !== 'Closed').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
    ];

    return (
        <div className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {stats.map((item) => (
                    <div key={item.name} className="card px-4 py-5 sm:p-6 flex items-center animate-slide-up">
                        <div className={`flex-shrink-0 rounded-md p-3 ${item.bg}`}>
                            <item.icon className={`h-6 w-6 ${item.color}`} />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-slate-500 truncate">{item.name}</dt>
                                <dd className="text-lg font-semibold text-slate-900">{item.value}</dd>
                            </dl>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl font-bold text-slate-900">Recent Cases</h2>

                <div className="flex flex-wrap gap-3">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Filter className="h-4 w-4 text-slate-400" />
                        </div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="pl-10 pr-8 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white text-sm shadow-sm transition-shadow"
                        >
                            <option value="">All Statuses</option>
                            <option value="New">New</option>
                            <option value="In Follow-up">In Follow-up</option>
                            <option value="Partially Paid">Partially Paid</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>

                    <button
                        onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                        className="inline-flex items-center px-4 py-2 border border-slate-200 rounded-lg bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-primary-600 transition-colors shadow-sm"
                    >
                        <ArrowUpDown className="h-4 w-4 mr-2" />
                        Due Date: {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                    </button>
                </div>
            </div>

            <div className="card overflow-hidden animate-fade-in">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Client Details</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Invoice Info</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Due Date</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-sm text-slate-500">
                                        <div className="flex justify-center items-center space-x-2">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                                            <span>Loading cases...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : cases.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-sm text-slate-500">
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="bg-slate-100 p-3 rounded-full mb-3">
                                                <AlertCircle className="h-6 w-6 text-slate-400" />
                                            </div>
                                            <p>No cases found matching your criteria.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                cases.map((c) => (
                                    <tr key={c.id} className="hover:bg-slate-50/80 transition-colors duration-150 group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">
                                                    {c.client?.client_name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div className="ml-3">
                                                    <div className="text-sm font-medium text-slate-900">{c.client?.client_name}</div>
                                                    <div className="text-xs text-slate-500">{c.client?.company_name}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm text-slate-600 font-mono bg-slate-100 px-2 py-1 rounded">{c.invoice_number}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-slate-900">
                                                ${Number(c.invoice_amount).toLocaleString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            {new Date(c.due_date).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(c.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Link
                                                to={`/cases/${c.id}`}
                                                className="text-primary-600 hover:text-primary-900 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-md transition-colors"
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
