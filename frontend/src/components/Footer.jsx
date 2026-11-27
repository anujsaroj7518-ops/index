import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Building2, Sparkles, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200/80 pt-12 pb-8 text-slate-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    
                    {/* Brand Info */}
                    <div className="md:col-span-1 space-y-3">
                        <Link to="/" className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-[#6A38C2] to-[#8B5CF6] flex items-center justify-center text-white font-black text-base shadow-sm">
                                IX
                            </div>
                            <span className="text-xl font-extrabold tracking-tight text-slate-900">
                                INDEX
                            </span>
                        </Link>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Your next opportunity is one connection away. Discover jobs, get referred by verified employees, and elevate your career.
                        </p>
                    </div>

                    {/* Platform links */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">Platform</h4>
                        <ul className="space-y-2 text-xs">
                            <li><Link to="/jobs" className="hover:text-[#6A38C2] transition-colors">Find Jobs</Link></li>
                            <li><Link to="/referrals" className="hover:text-[#6A38C2] transition-colors">Referral Connect</Link></li>
                            <li><Link to="/community" className="hover:text-[#6A38C2] transition-colors">Community Feed</Link></li>
                            <li><Link to="/companies" className="hover:text-[#6A38C2] transition-colors">Company Directory</Link></li>
                            <li><Link to="/cold-email" className="hover:text-[#6A38C2] transition-colors">AI Outreach Assistant</Link></li>
                        </ul>
                    </div>

                    {/* For Employers & Referrers */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">Community</h4>
                        <ul className="space-y-2 text-xs">
                            <li><Link to="/referrals" className="hover:text-[#6A38C2] transition-colors">Offer a Referral</Link></li>
                            <li><Link to="/community" className="hover:text-[#6A38C2] transition-colors">Hiring Posts</Link></li>
                            <li><Link to="/signup" className="hover:text-[#6A38C2] transition-colors">Verify Employee Status</Link></li>
                            <li><Link to="/login" className="hover:text-[#6A38C2] transition-colors">Recruiter Portal</Link></li>
                        </ul>
                    </div>

                    {/* Mission note */}
                    <div className="bg-purple-50/50 p-4 rounded-2xl border border-purple-100/60">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6A38C2]">
                            <Sparkles className="h-3.5 w-3.5" /> Core Mission
                        </span>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            Connecting candidates directly with the humans behind the hiring screens for warm introductions and verified referrals.
                        </p>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
                    <p>© {new Date().getFullYear()} INDEX Inc. All rights reserved.</p>
                    <div className="flex items-center gap-1">
                        <span>Built for ambitious professionals</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
