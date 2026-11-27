import React, { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { 
    LogOut, 
    User2, 
    Briefcase, 
    Users, 
    Building2, 
    Sparkles, 
    Bookmark, 
    LayoutDashboard, 
    CheckCircle2, 
    Menu, 
    X,
    PlusCircle
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message || "Logged out successfully");
            }
        } catch (error) {
            console.log(error);
            dispatch(setUser(null));
            navigate("/");
            toast.success("Logged out");
        }
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Find Jobs", path: "/jobs", icon: Briefcase },
        { name: "Referrals", path: "/referrals", icon: Users, badge: "USP" },
        { name: "Community", path: "/community", icon: Users },
        { name: "Companies", path: "/companies", icon: Building2 },
        { name: "AI Outreach", path: "/cold-email", icon: Sparkles, highlight: true },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
            <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4 sm:px-6 lg:px-8">
                
                {/* Brand Logo */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[#6A38C2] to-[#8B5CF6] flex items-center justify-center shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform duration-200">
                        <span className="text-white font-black text-lg tracking-wider">IX</span>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                            <span className="text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-[#6A38C2] transition-colors">
                                INDEX
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#6A38C2]"></span>
                        </div>
                        <span className="text-[10px] -mt-1 font-medium text-slate-400 tracking-wider uppercase hidden sm:inline">
                            Careers & Referrals
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex items-center gap-1 lg:gap-2">
                    {navLinks.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path);
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 relative ${
                                    active
                                        ? "text-[#6A38C2] bg-purple-50/80 font-semibold"
                                        : item.highlight
                                        ? "text-[#6A38C2] hover:bg-purple-50"
                                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                                }`}
                            >
                                {Icon && <Icon className={`h-4 w-4 ${active || item.highlight ? "text-[#6A38C2]" : "text-slate-400"}`} />}
                                <span>{item.name}</span>
                                {item.badge && (
                                    <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded-full bg-purple-100 text-[#6A38C2]">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}

                    {/* Recruiter Quick Controls if authenticated as Recruiter */}
                    {user && (user.role === 'recruiter' || user.role === 'admin') && (
                        <div className="pl-2 border-l border-slate-200 flex items-center gap-2">
                            <Link to="/admin/jobs">
                                <Button variant="ghost" size="sm" className="text-xs font-semibold text-slate-700">
                                    Manage Jobs
                                </Button>
                            </Link>
                            <Link to="/admin/jobs/create">
                                <Button size="sm" className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs gap-1 shadow-xs">
                                    <PlusCircle className="h-3.5 w-3.5" /> Post Job
                                </Button>
                            </Link>
                        </div>
                    )}
                </nav>

                {/* Right side CTA & User Profile */}
                <div className="flex items-center gap-3">
                    {!user ? (
                        <div className="hidden sm:flex items-center gap-2.5">
                            <Link to="/login">
                                <Button variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-50 font-medium">
                                    Log in
                                </Button>
                            </Link>
                            <Link to="/signup">
                                <Button className="bg-[#6A38C2] hover:bg-[#582cb0] text-white font-medium shadow-sm shadow-purple-500/20">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/dashboard" className="hidden sm:block">
                                <Button variant="ghost" size="sm" className="text-xs text-slate-600 gap-1.5">
                                    <LayoutDashboard className="h-4 w-4 text-purple-600" />
                                    <span>Dashboard</span>
                                </Button>
                            </Link>

                            <Popover>
                                <PopoverTrigger asChild>
                                    <div className="flex items-center gap-2 cursor-pointer p-1 rounded-full hover:ring-2 hover:ring-purple-200 transition-all">
                                        <Avatar className="h-9 w-9 border border-purple-100 shadow-xs">
                                            <AvatarImage 
                                                src={user?.profile?.profilePhoto || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"} 
                                                alt={user?.fullname} 
                                            />
                                            <AvatarFallback className="bg-purple-100 text-[#6A38C2] font-bold text-xs">
                                                {user?.fullname?.slice(0, 2)?.toUpperCase() || "US"}
                                            </AvatarFallback>
                                        </Avatar>
                                    </div>
                                </PopoverTrigger>

                                <PopoverContent className="w-80 p-0 border border-slate-100 shadow-xl rounded-2xl overflow-hidden" align="end">
                                    {/* User Header */}
                                    <div className="bg-gradient-to-br from-purple-50 via-white to-slate-50 p-4 border-b border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                                                <AvatarImage src={user?.profile?.profilePhoto || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"} />
                                                <AvatarFallback className="bg-[#6A38C2] text-white font-bold">
                                                    {user?.fullname?.slice(0, 2)?.toUpperCase() || "US"}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-1.5">
                                                    <h4 className="font-semibold text-slate-900 truncate text-sm">
                                                        {user?.fullname}
                                                    </h4>
                                                    {(user?.isVerified || user?.isCompanyEmailVerified) && (
                                                        <CheckCircle2 className="h-4 w-4 text-emerald-500 fill-emerald-100 shrink-0" title="Verified Professional" />
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                                                <div className="mt-1 flex items-center gap-2">
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-purple-100 text-[#6A38C2]">
                                                        {user?.role === 'student' ? 'Job Seeker' : user?.role}
                                                    </span>
                                                    {user?.profile?.currentCompany && (
                                                        <span className="text-[11px] text-slate-500 truncate">
                                                            @ {user.profile.currentCompany}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Links */}
                                    <div className="p-2 space-y-0.5 text-sm text-slate-700">
                                        <Link 
                                            to="/dashboard"
                                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-[#6A38C2] transition-colors"
                                        >
                                            <LayoutDashboard className="h-4 w-4 text-purple-600" />
                                            <span>User Dashboard</span>
                                        </Link>

                                        <Link 
                                            to="/profile"
                                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-[#6A38C2] transition-colors"
                                        >
                                            <User2 className="h-4 w-4 text-slate-500" />
                                            <span>Profile & Resume</span>
                                        </Link>

                                        <Link 
                                            to="/dashboard?tab=saved"
                                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-[#6A38C2] transition-colors"
                                        >
                                            <Bookmark className="h-4 w-4 text-slate-500" />
                                            <span>Saved Jobs</span>
                                        </Link>

                                        {user?.role === 'recruiter' && (
                                            <>
                                                <Link 
                                                    to="/admin/companies"
                                                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-[#6A38C2] transition-colors"
                                                >
                                                    <Building2 className="h-4 w-4 text-slate-500" />
                                                    <span>My Companies</span>
                                                </Link>
                                                <Link 
                                                    to="/admin/jobs"
                                                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-slate-50 hover:text-[#6A38C2] transition-colors"
                                                >
                                                    <Briefcase className="h-4 w-4 text-slate-500" />
                                                    <span>Job Management</span>
                                                </Link>
                                            </>
                                        )}

                                        <div className="pt-1 mt-1 border-t border-slate-100">
                                            <button
                                                onClick={logoutHandler}
                                                className="w-full flex items-center gap-2.5 px-3 py-2 text-rose-600 rounded-lg hover:bg-rose-50 transition-colors text-left"
                                            >
                                                <LogOut className="h-4 w-4" />
                                                <span>Log out</span>
                                            </button>
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </div>
                    )}

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 md:hidden transition-colors"
                        aria-label="Toggle Menu"
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg">
                    {navLinks.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path);
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium ${
                                    active ? "bg-purple-50 text-[#6A38C2] font-semibold" : "text-slate-700 hover:bg-slate-50"
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    {Icon && <Icon className={`h-5 w-5 ${active ? "text-[#6A38C2]" : "text-slate-400"}`} />}
                                    <span>{item.name}</span>
                                </div>
                                {item.badge && (
                                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-purple-100 text-[#6A38C2]">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}

                    {!user ? (
                        <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                            <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                                <Button variant="outline" className="w-full justify-center">Log in</Button>
                            </Link>
                            <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                                <Button className="w-full justify-center bg-[#6A38C2] hover:bg-[#582cb0] text-white">Get Started</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="pt-4 border-t border-slate-100 space-y-2">
                            <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2 text-slate-700">
                                <LayoutDashboard className="h-5 w-5 text-purple-600" />
                                <span>Dashboard</span>
                            </Link>
                            <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2 text-slate-700">
                                <User2 className="h-5 w-5 text-slate-400" />
                                <span>Profile</span>
                            </Link>
                            <button onClick={logoutHandler} className="w-full flex items-center gap-3 px-3 py-2 text-rose-600">
                                <LogOut className="h-5 w-5" />
                                <span>Log out</span>
                            </button>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;
