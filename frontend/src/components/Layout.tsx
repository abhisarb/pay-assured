import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, UserPlus, PlusSquare, Briefcase } from 'lucide-react';

const Layout: React.FC = () => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="flex h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-purple-950 font-sans text-slate-100 overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
            {/* Glass Sidebar with Blue Glow */}
            <aside className="w-64 bg-slate-950/40 backdrop-blur-xl border-r border-blue-500/30 flex flex-col relative z-20 shadow-[5px_0_40px_rgba(59,130,246,0.3)] rounded-r-3xl m-4 ml-0">
                {/* Logo/Title */}
                <div className="p-8 flex flex-col gap-8">
                    <h1 className="text-xl font-bold tracking-tight text-white">
                        Invoice<br />Recovery<br />Case Tracker
                    </h1>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 px-6 space-y-3">
                    <Link
                        to="/"
                        className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 font-medium text-base ${isActive('/')
                                ? 'bg-blue-500/20 text-white border border-blue-400/40'
                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/create-client"
                        className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 font-medium text-base ${isActive('/create-client')
                                ? 'bg-blue-500/20 text-white border border-blue-400/40'
                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                    >
                        New Client
                    </Link>

                    <Link
                        to="/create-case"
                        className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 font-medium text-base ${isActive('/create-case')
                                ? 'bg-blue-500/20 text-white border border-blue-400/40'
                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                    >
                        New Case
                    </Link>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-auto relative z-10 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
