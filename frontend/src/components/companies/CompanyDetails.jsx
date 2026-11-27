import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import Footer from '../Footer';
import LatestJobCards from '../LatestJobCards';
import ReferralCard from '../referrals/ReferralCard';
import RequestReferralDialog from '../referrals/RequestReferralDialog';
import { Button } from '../ui/button';
import { 
    Building2, 
    MapPin, 
    Globe, 
    Mail, 
    ExternalLink, 
    Briefcase, 
    Users, 
    Sparkles, 
    ArrowLeft, 
    CheckCircle2, 
    Loader2 
} from 'lucide-react';

const LinkedinIcon = (props) => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '@/utils/constant';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';

const CompanyDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useSelector(store => store.auth);

    const [company, setCompany] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [referrals, setReferrals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('jobs'); // 'jobs' | 'referrals' | 'about'

    // Referral request modal state
    const [selectedReferral, setSelectedReferral] = useState(null);
    const [isRequestOpen, setIsRequestOpen] = useState(false);

    const fetchCompanyData = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${COMPANY_API_END_POINT}/details/${id}`);
            if (res.data.success) {
                setCompany(res.data.company);
                setJobs(res.data.jobs || []);
                setReferrals(res.data.referrals || []);
            }
        } catch (error) {
            console.error("Error loading company details:", error);
            toast.error("Failed to load company profile");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCompanyData();
    }, [id]);

    const handleOpenRequest = (referral) => {
        if (!user) {
            toast.error("Please login to request a referral.");
            navigate("/login");
            return;
        }
        setSelectedReferral(referral);
        setIsRequestOpen(true);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
                <Navbar />
                <div className="py-24 text-center">
                    <Loader2 className="h-8 w-8 text-[#6A38C2] animate-spin mx-auto mb-3" />
                    <p className="text-xs text-slate-500">Loading company profile...</p>
                </div>
                <Footer />
            </div>
        );
    }

    if (!company) {
        return (
            <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
                <Navbar />
                <div className="max-w-md mx-auto py-24 text-center">
                    <Building2 className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                    <h3 className="font-bold text-slate-800 text-lg">Company Not Found</h3>
                    <p className="text-xs text-slate-500 mt-1 mb-4">The company you are looking for does not exist or has been removed.</p>
                    <Link to="/companies">
                        <Button className="bg-[#6A38C2] text-white text-xs">Return to Directory</Button>
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                {/* Back button */}
                <Link to="/companies" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#6A38C2] mb-6 transition-colors">
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to Companies Directory</span>
                </Link>

                {/* Company Banner Header */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs mb-8">
                    <div className="flex flex-col md:flex-row items-start justify-between gap-6 pb-6 border-b border-slate-100">
                        <div className="flex items-start gap-5">
                            <div className="h-20 w-20 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-[#6A38C2] font-black text-2xl shrink-0 overflow-hidden shadow-xs">
                                {company.logo ? (
                                    <img src={company.logo} alt={company.name} className="h-full w-full object-cover" />
                                ) : (
                                    <span>{company.name?.slice(0, 2)?.toUpperCase()}</span>
                                )}
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                        {company.name}
                                    </h1>
                                    {company.isVerified && (
                                        <CheckCircle2 className="h-5 w-5 text-emerald-500 fill-emerald-100 shrink-0" title="Verified Company" />
                                    )}
                                </div>

                                <p className="text-xs text-slate-500 mt-1">
                                    {company.industry || "Technology"} • Founded with high impact
                                </p>

                                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-3 font-medium">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                        <span>{company.location || "Remote / Hybrid"}</span>
                                    </div>

                                    {company.website && (
                                        <a 
                                            href={company.website.startsWith("http") ? company.website : `https://${company.website}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="flex items-center gap-1 text-[#6A38C2] hover:underline"
                                        >
                                            <Globe className="h-3.5 w-3.5" />
                                            <span>Official Website</span>
                                        </a>
                                    )}

                                    {company.careersPage && (
                                        <a 
                                            href={company.careersPage.startsWith("http") ? company.careersPage : `https://${company.careersPage}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="flex items-center gap-1 text-slate-700 hover:text-[#6A38C2]"
                                        >
                                            <Briefcase className="h-3.5 w-3.5" />
                                            <span>Careers Page</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Direct Outreach CTA */}
                        <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full md:w-auto">
                            <Link 
                                to={`/cold-email?company=${encodeURIComponent(company.name)}`}
                                className="w-full sm:w-auto"
                            >
                                <Button className="w-full bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl h-10 px-5 gap-1.5 shadow-sm shadow-purple-500/20">
                                    <Sparkles className="h-4 w-4" />
                                    <span>Draft Outreach Email</span>
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex items-center gap-2 pt-6">
                        <button
                            onClick={() => setActiveTab('jobs')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                activeTab === 'jobs' 
                                    ? "bg-[#6A38C2] text-white shadow-xs" 
                                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                            }`}
                        >
                            <Briefcase className="h-3.5 w-3.5" />
                            <span>Open Jobs ({jobs.length})</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('referrals')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                activeTab === 'referrals' 
                                    ? "bg-[#6A38C2] text-white shadow-xs" 
                                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                            }`}
                        >
                            <Users className="h-3.5 w-3.5" />
                            <span>Employee Referrals ({referrals.length})</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('about')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                activeTab === 'about' 
                                    ? "bg-[#6A38C2] text-white shadow-xs" 
                                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                            }`}
                        >
                            <Building2 className="h-3.5 w-3.5" />
                            <span>About & Culture</span>
                        </button>
                    </div>
                </div>

                {/* Tab 1: Jobs Content */}
                {activeTab === 'jobs' && (
                    <div className="space-y-4">
                        <h2 className="text-lg font-bold text-slate-900">
                            Available Openings at {company.name}
                        </h2>

                        {jobs.length === 0 ? (
                            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center shadow-xs">
                                <Briefcase className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                                <h3 className="font-bold text-slate-800 text-sm">No Active Postings Found Right Now</h3>
                                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                                    Check the Employee Referrals tab to reach employees who can submit your profile internally.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {jobs.map((job) => (
                                    <LatestJobCards key={job._id} job={{ ...job, company }} />
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 2: Referrals Content */}
                {activeTab === 'referrals' && (
                    <div className="space-y-4">
                        <h2 className="text-lg font-bold text-slate-900">
                            Verified Insiders Offering Referrals
                        </h2>

                        {referrals.length === 0 ? (
                            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center shadow-xs">
                                <Users className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                                <h3 className="font-bold text-slate-800 text-sm">No Active Referral Posts for {company.name}</h3>
                                <p className="text-xs text-slate-500 mt-1 mb-4 max-w-sm mx-auto">
                                    Do you work at {company.name}? You can publish a referral post to assist qualified applicants.
                                </p>
                                <Link to="/referrals">
                                    <Button className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs rounded-xl">
                                        Offer a Referral
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {referrals.map((ref) => (
                                    <ReferralCard
                                        key={ref._id}
                                        referral={ref}
                                        onRequestClick={handleOpenRequest}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 3: About Company Content */}
                {activeTab === 'about' && (
                    <div className="bg-white rounded-3xl border border-slate-200/90 p-8 shadow-xs space-y-6">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900 mb-2">Company Overview</h2>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                                {company.description || `${company.name} is a leading enterprise driving digital innovation and building scalable technology products.`}
                            </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                            <h3 className="text-sm font-bold text-slate-900 mb-3">Public Recruitment & Links</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Website</span>
                                    <span className="font-semibold text-slate-800 truncate block mt-0.5">{company.website || "Not provided"}</span>
                                </div>
                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Careers Portal</span>
                                    <span className="font-semibold text-slate-800 truncate block mt-0.5">{company.careersPage || "Check company domain"}</span>
                                </div>
                                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Contact</span>
                                    <span className="font-semibold text-slate-800 truncate block mt-0.5">{company.contactEmail || "Via INDEX portal"}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <RequestReferralDialog
                isOpen={isRequestOpen}
                onClose={() => {
                    setIsRequestOpen(false);
                    setSelectedReferral(null);
                }}
                referralPost={selectedReferral}
                onRequestSuccess={fetchCompanyData}
            />

            <Footer />
        </div>
    );
};

export default CompanyDetails;
