import React, { useState } from 'react';
import { Button } from './ui/button';
import { Search, MapPin, Sparkles, Users, ArrowRight, ShieldCheck, Briefcase } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate, Link } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const [location, setLocation] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (e) => {
        if (e) e.preventDefault();
        const fullQuery = [query.trim(), location.trim()].filter(Boolean).join(" ");
        dispatch(setSearchedQuery(fullQuery || query));
        navigate("/jobs");
    };

    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-purple-50/70 via-white to-white pt-16 pb-20 lg:pt-24 lg:pb-28">
            {/* Subtle background glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-200/40 blur-[100px] rounded-full pointer-events-none -z-10"></div>
            
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                
                {/* Pill Tagline */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/80 border border-purple-200/60 text-[#6A38C2] text-xs font-semibold mb-6 shadow-xs animate-fade-in">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Your Next Opportunity Is One Connection Away</span>
                </div>

                {/* Primary Heading */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] mb-6">
                    Find Jobs. Connect with Employees. <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A38C2] to-indigo-600">
                        Get Referred.
                    </span>
                </h1>

                {/* Description */}
                <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 mb-10 leading-relaxed font-normal">
                    Discover opportunities, connect with industry professionals, and get closer to your dream company through internal referrals and AI-powered outreach.
                </p>

                {/* Search Bar Container */}
                <form 
                    onSubmit={searchJobHandler}
                    className="max-w-3xl mx-auto bg-white p-2 sm:p-2.5 rounded-2xl sm:rounded-full border border-slate-200 shadow-xl shadow-purple-950/5 flex flex-col sm:flex-row items-center gap-2 mb-8"
                >
                    {/* Role / Keyword input */}
                    <div className="flex items-center gap-3 w-full sm:flex-1 px-3 py-1.5 sm:py-0">
                        <Search className="h-5 w-5 text-slate-400 shrink-0" />
                        <input
                            type="text"
                            placeholder="Job title, skills, or company..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full text-sm text-slate-800 placeholder-slate-400 outline-none bg-transparent"
                        />
                    </div>

                    <div className="hidden sm:block h-7 w-[1px] bg-slate-200"></div>

                    {/* Location input */}
                    <div className="flex items-center gap-3 w-full sm:w-48 px-3 py-1.5 sm:py-0">
                        <MapPin className="h-5 w-5 text-slate-400 shrink-0" />
                        <input
                            type="text"
                            placeholder="City, state, or remote"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full text-sm text-slate-800 placeholder-slate-400 outline-none bg-transparent"
                        />
                    </div>

                    {/* Search Submit button */}
                    <Button 
                        type="submit"
                        className="w-full sm:w-auto px-6 py-2.5 rounded-xl sm:rounded-full bg-[#6A38C2] hover:bg-[#582cb0] text-white font-semibold text-sm shadow-sm gap-2 transition-transform active:scale-95"
                    >
                        <span>Search Jobs</span>
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </form>

                {/* Quick Action Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                    <Link to="/jobs">
                        <Button 
                            variant="outline" 
                            className="border-slate-200 bg-white text-slate-700 hover:text-[#6A38C2] hover:border-purple-200 hover:bg-purple-50/50 rounded-xl px-5 py-2 font-medium text-sm gap-2 shadow-xs"
                        >
                            <Briefcase className="h-4 w-4 text-[#6A38C2]" />
                            <span>Explore Jobs</span>
                        </Button>
                    </Link>

                    <Link to="/referrals">
                        <Button 
                            className="bg-[#6A38C2] hover:bg-[#582cb0] text-white rounded-xl px-5 py-2 font-medium text-sm gap-2 shadow-md shadow-purple-500/20"
                        >
                            <Users className="h-4 w-4" />
                            <span>Find Referrals</span>
                        </Button>
                    </Link>

                    <Link to="/cold-email">
                        <Button 
                            variant="ghost" 
                            className="text-slate-600 hover:text-[#6A38C2] rounded-xl px-4 py-2 font-medium text-sm gap-1.5"
                        >
                            <Sparkles className="h-4 w-4 text-purple-500" />
                            <span>AI Cold Email Assistant</span>
                        </Button>
                    </Link>
                </div>

                {/* Trust Badges */}
                <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-500 font-medium">
                    <div className="flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-emerald-500" />
                        <span>Verified Company Employees</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-purple-500" />
                        <span>Direct Warm Introductions</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4 text-indigo-500" />
                        <span>AI-Powered Personalization</span>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default HeroSection;
