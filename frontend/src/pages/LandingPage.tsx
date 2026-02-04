import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Users, TrendingUp, Clock, Briefcase, Zap, Shield, Globe } from 'lucide-react';

const LandingPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-hidden relative">
            {/* Ambient Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-[30%] left-[40%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px]"></div>
            </div>

            {/* Navigation */}
            <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                        <Briefcase className="h-6 w-6" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">
                        Invoice<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Tracker</span>
                    </span>
                </div>
                <Link to="/" className="px-6 py-2.5 text-sm font-medium text-cyan-400 hover:text-white border border-cyan-500/30 hover:bg-cyan-500/10 rounded-full transition-all shadow-[0_0_10px_rgba(6,182,212,0.1)] hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                    Log in
                </Link>
            </nav>

            {/* Hero Section */}
            <div className="container mx-auto px-6 py-20 relative z-10">
                <div className="text-center mb-20 animate-fade-in">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-900/50 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                        <Zap className="h-4 w-4 mr-2" />
                        Next Gen Invoice Recovery
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        Recover Revenue
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-gradient-x">At Light Speed</span>
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        The futuristic solution for tracking cases, managing clients, and recovering payments with AI-driven precision and cyber-secure reliability.
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-full shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] transition-all duration-300 group border border-cyan-400/20 text-lg"
                    >
                        Get Started Now
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {/* Card 1 */}
                    <div className="group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-slate-800/50 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-cyan-500/30 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                                <FileText className="h-7 w-7 text-cyan-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-300 transition-colors">
                                Smart Tracking
                            </h3>
                            <p className="text-slate-400 leading-relaxed">
                                Real-time monitoring of all your recovery cases with advanced filtering and status updates.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-slate-800/50 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-purple-500/30 transition-colors shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                                <Users className="h-7 w-7 text-purple-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-purple-300 transition-colors">
                                Client Intelligence
                            </h3>
                            <p className="text-slate-400 leading-relaxed">
                                Deep insights into client behavior and payment history to optimize your recovery strategies.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-slate-800/50 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-emerald-500/30 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                                <TrendingUp className="h-7 w-7 text-emerald-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-emerald-300 transition-colors">
                                Predictive Analytics
                            </h3>
                            <p className="text-slate-400 leading-relaxed">
                                Forecast recovery rates and cash flow with our cutting-edge predictive modeling engine.
                            </p>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-amber-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-slate-800/50 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-amber-500/30 transition-colors shadow-[0_0_15px_rgba(245,158,11,0.1)]">
                                <Clock className="h-7 w-7 text-amber-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-amber-300 transition-colors">
                                Automated Workflows
                            </h3>
                            <p className="text-slate-400 leading-relaxed">
                                Set up automated follow-ups and reminders to ensure no case ever falls through the cracks.
                            </p>
                        </div>
                    </div>

                    {/* Card 5 */}
                    <div className="group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-slate-800/50 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-blue-500/30 transition-colors shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                                <Shield className="h-7 w-7 text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-300 transition-colors">
                                Bank-Grade Security
                            </h3>
                            <p className="text-slate-400 leading-relaxed">
                                Your data is protected by state-of-the-art encryption and security protocols.
                            </p>
                        </div>
                    </div>

                    {/* Card 6 */}
                    <div className="group bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-pink-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)] relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-slate-800/50 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-pink-500/30 transition-colors shadow-[0_0_15px_rgba(236,72,153,0.1)]">
                                <Globe className="h-7 w-7 text-pink-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-pink-300 transition-colors">
                                Global Reach
                            </h3>
                            <p className="text-slate-400 leading-relaxed">
                                Manage invoices and clients from anywhere in the world with multi-currency support.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
