import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, UserPlus, FilePlus, Briefcase, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Layout: React.FC = () => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const isActive = (path: string) => location.pathname === path;

    const NavLink = ({ to, icon: Icon, children }: { to: string; icon: any; children: React.ReactNode }) => (
        <Link
            to={to}
            className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${isActive(to)
                    ? 'bg-primary-50 text-primary-700 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
        >
            <Icon className={`h-4 w-4 mr-2 ${isActive(to) ? 'text-primary-600' : 'text-slate-400'}`} />
            {children}
        </Link>
    );

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col">
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link to="/" className="flex-shrink-0 flex items-center group">
                                <div className="bg-primary-600 p-2 rounded-lg shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform duration-200">
                                    <Briefcase className="h-6 w-6 text-white" />
                                </div>
                                <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
                                    PayAssured
                                </span>
                            </Link>
                            <div className="hidden sm:ml-10 sm:flex sm:space-x-4">
                                <NavLink to="/" icon={LayoutDashboard}>Dashboard</NavLink>
                                <NavLink to="/create-client" icon={UserPlus}>New Client</NavLink>
                                <NavLink to="/create-case" icon={FilePlus}>New Case</NavLink>
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex items-center sm:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
                            >
                                {isMobileMenuOpen ? (
                                    <X className="block h-6 w-6" />
                                ) : (
                                    <Menu className="block h-6 w-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                {isMobileMenuOpen && (
                    <div className="sm:hidden bg-white border-b border-slate-200 animate-slide-up">
                        <div className="pt-2 pb-3 space-y-1 px-4">
                            <Link
                                to="/"
                                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/') ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Dashboard
                            </Link>
                            <Link
                                to="/create-client"
                                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/create-client') ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                New Client
                            </Link>
                            <Link
                                to="/create-case"
                                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive('/create-case') ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                New Case
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
