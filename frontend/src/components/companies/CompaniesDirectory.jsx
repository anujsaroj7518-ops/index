import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import Footer from '../Footer';
import { Button } from '../ui/button';
import { 
    Building2, 
    Search, 
    MapPin, 
    Briefcase, 
    Users, 
    ExternalLink, 
    CheckCircle2, 
    Sparkles, 
    Loader2 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';

const CompaniesDirectory = () => {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIndustry, setSelectedIndustry] = useState('All');

    const industries = ["All", "Technology", "Fintech", "E-Commerce", "SaaS", "Artificial Intelligence", "Healthcare"];

    const fetchCompanies = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${COMPANY_API_END_POINT}/all`, {
                params: {
                    search: searchQuery || undefined,
                    industry: selectedIndustry !== 'All' ? selectedIndustry : undefined
                }
            });
            if (res.data.success) {
                setCompanies(res.data.companies || []);
            }
        } catch (error) {
            console.error("Error loading companies:", error);
            toast.error("Failed to load companies");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCompanies();
    }, [selectedIndustry]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        fetchCompanies();
    };

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl shadow-purple-950/10 mb-8">
                    <div className="relative max-w-2xl space-y-3">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-200">
                            <Building2 className="h-3.5 w-3.5" />
                            <span>INDEX Company Directory</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
                            Explore Top Employers & Workplaces
                        </h1>

                        <p className="text-purple-100 text-xs sm:text-sm leading-relaxed max-w-xl">
                            Discover active job openings, company culture, official careers portals, and connect with verified employees for referral opportunities.
                        </p>
                    </div>
                </div>

                {/* Search & Filter Bar */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-4 mb-8 shadow-xs space-y-4">
                    <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="flex-1 w-full relative">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by company name, location, or industry..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 rounded-xl text-xs sm:text-sm border border-slate-200 outline-none focus:border-[#6A38C2] focus:bg-white transition-all"
                            />
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <Button
                                type="submit"
                                className="bg-[#6A38C2] hover:bg-[#582cb0] text-white rounded-xl text-xs font-semibold h-10 px-6 flex-1 sm:flex-initial"
                            >
                                Search
                            </Button>
                            {searchQuery && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setSearchQuery('');
                                    }}
                                    className="rounded-xl text-xs h-10 px-3 border-slate-200 text-slate-600"
                                >
                                    Clear
                                </Button>
                            )}
                        </div>
                    </form>

                    {/* Industry Pills */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
                        <span className="text-[11px] font-semibold text-slate-400 mr-1">Industry:</span>
                        {industries.map((ind) => (
                            <button
                                key={ind}
                                onClick={() => setSelectedIndustry(ind)}
                                className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                    selectedIndustry === ind
                                        ? "bg-purple-100 text-[#6A38C2] ring-1 ring-purple-300"
                                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                                }`}
                            >
                                {ind}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Company Grid */}
                {loading ? (
                    <div className="py-20 text-center">
                        <Loader2 className="h-8 w-8 text-[#6A38C2] animate-spin mx-auto mb-3" />
                        <p className="text-xs text-slate-500">Discovering companies...</p>
                    </div>
                ) : companies.length === 0 ? (
                    <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-xs">
                        <Building2 className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                        <h3 className="font-bold text-slate-800 text-base">No Companies Found</h3>
                        <p className="text-xs text-slate-500 mt-1 mb-5">
                            Try broadening your search query or check back soon as recruiters register new employers.
                        </p>
                    </div>
                ) : (
                    <div>
                        <p className="text-xs font-medium text-slate-500 mb-4">
                            Showing <span className="font-bold text-slate-800">{companies.length}</span> verified companies
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {companies.map((comp) => (
                                <div
                                    key={comp._id}
                                    className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs hover:shadow-lg hover:border-purple-300 transition-all flex flex-col justify-between"
                                >
                                    <div>
                                        {/* Logo & Name */}
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className="h-14 w-14 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-[#6A38C2] font-black text-xl shrink-0 overflow-hidden shadow-xs">
                                                {comp.logo ? (
                                                    <img src={comp.logo} alt={comp.name} className="h-full w-full object-cover" />
                                                ) : (
                                                    <span>{comp.name?.slice(0, 2)?.toUpperCase() || "CO"}</span>
                                                )}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-1.5">
                                                    <h3 className="font-extrabold text-base text-slate-900 truncate">
                                                        {comp.name}
                                                    </h3>
                                                    {comp.isVerified && (
                                                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" title="Verified Company" />
                                                    )}
                                                </div>
                                                <span className="text-xs text-slate-500 block mt-0.5 truncate">
                                                    {comp.industry || "Technology"}
                                                </span>
                                                <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1">
                                                    <MapPin className="h-3 w-3 shrink-0" />
                                                    <span className="truncate">{comp.location || "Multiple locations"}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                                            {comp.description || "Leading innovator building next-generation technology solutions and workplace cultures."}
                                        </p>

                                        {/* Badges */}
                                        <div className="flex flex-wrap items-center gap-2 mb-4 text-[11px]">
                                            <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-[#6A38C2] font-bold">
                                                {comp.openJobsCount || 0} Open Roles
                                            </span>
                                            {comp.activeReferralsCount > 0 && (
                                                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold">
                                                    {comp.activeReferralsCount} Referrals Open
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action footer */}
                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                                        <Link 
                                            to={`/companies/${comp._id}`}
                                            className="flex-1"
                                        >
                                            <Button size="sm" className="w-full bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl h-9">
                                                View Profile & Jobs
                                            </Button>
                                        </Link>

                                        {comp.website && (
                                            <a
                                                href={comp.website.startsWith("http") ? comp.website : `https://${comp.website}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                                                title="Official Website"
                                            >
                                                <ExternalLink className="h-4 w-4" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default CompaniesDirectory;
