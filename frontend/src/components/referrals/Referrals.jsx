import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import Footer from '../Footer';
import ReferralCard from './ReferralCard';
import CreateReferralDialog from './CreateReferralDialog';
import RequestReferralDialog from './RequestReferralDialog';
import QuickColdEmailDialog from './QuickColdEmailDialog';
import { SAMPLE_EMPLOYEE_REFERRALS } from '@/data/sampleReferrals';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Search, Users, PlusCircle, Sparkles, Building2, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { REFERRAL_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';

const Referrals = () => {
    const { user } = useSelector(store => store.auth);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const initialCompany = searchParams.get('company') || '';
    const initialRole = searchParams.get('role') || '';

    const [referralPosts, setReferralPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState(initialCompany || initialRole || '');
    const [filterCompany, setFilterCompany] = useState(initialCompany);

    // Dialog state
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [selectedReferral, setSelectedReferral] = useState(null);
    const [isRequestOpen, setIsRequestOpen] = useState(false);
    const [selectedColdEmailReferral, setSelectedColdEmailReferral] = useState(null);
    const [isColdEmailOpen, setIsColdEmailOpen] = useState(false);

    const filterSampleReferrals = (term, company) => {
        let results = SAMPLE_EMPLOYEE_REFERRALS;
        if (company) {
            const cLower = company.toLowerCase().trim();
            results = results.filter(r => r.company.toLowerCase().includes(cLower) || cLower.includes(r.company.toLowerCase()));
        }
        if (term) {
            const tLower = term.toLowerCase().trim();
            results = results.filter(r => 
                r.company.toLowerCase().includes(tLower) ||
                r.jobRole.toLowerCase().includes(tLower) ||
                r.employee?.fullname?.toLowerCase().includes(tLower) ||
                r.eligibility?.toLowerCase().includes(tLower) ||
                r.description?.toLowerCase().includes(tLower)
            );
        }
        return results;
    };

    const fetchReferralPosts = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${REFERRAL_API_END_POINT}/posts`, {
                params: {
                    keyword: searchTerm || undefined,
                    company: filterCompany || undefined
                }
            });
            
            const backendPosts = (res.data?.success && res.data.referralPosts) ? res.data.referralPosts : [];
            const sampleFiltered = filterSampleReferrals(searchTerm, filterCompany);
            
            const backendIds = new Set(backendPosts.map(p => p._id));
            const merged = [...backendPosts, ...sampleFiltered.filter(s => !backendIds.has(s._id))];

            setReferralPosts(merged);
        } catch (error) {
            console.log("Loading referrals from employee directory:", error);
            const sampleFiltered = filterSampleReferrals(searchTerm, filterCompany);
            setReferralPosts(sampleFiltered);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReferralPosts();
    }, [filterCompany]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        fetchReferralPosts();
    };

    const handleOpenRequest = (referral) => {
        if (!user) {
            toast.error("Please login to request a referral.");
            navigate("/login");
            return;
        }
        setSelectedReferral(referral);
        setIsRequestOpen(true);
    };

    const handleOfferClick = () => {
        if (!user) {
            toast.error("Please log in to post referral opportunities.");
            navigate("/login");
            return;
        }
        setIsCreateOpen(true);
    };

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                
                {/* Hero Header */}
                <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl shadow-purple-950/10 mb-8">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative max-w-2xl space-y-4">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-200">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>INDEX Referral Marketplace</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                            Connect with Insiders. <br />
                            Get Verified Referrals.
                        </h1>

                        <p className="text-purple-100 text-xs sm:text-sm leading-relaxed max-w-xl">
                            Employees from top companies offer referrals to ambitious developers. Skip the black-hole ATS filter and get direct interview reviews.
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-3">
                            <Button 
                                onClick={handleOfferClick}
                                className="bg-[#6A38C2] hover:bg-[#582cb0] text-white font-semibold text-xs rounded-xl h-10 px-5 gap-2 shadow-md shadow-purple-500/20"
                            >
                                <PlusCircle className="h-4 w-4" />
                                <span>Offer a Referral</span>
                            </Button>

                            <Button 
                                variant="outline"
                                onClick={() => navigate("/dashboard?tab=referrals")}
                                className="border-white/20 bg-white/5 text-white hover:bg-white/15 text-xs font-semibold rounded-xl h-10 px-4"
                            >
                                <span>Track My Requests</span>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Search & Filter Bar */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-4 mb-8 shadow-xs">
                    <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="flex-1 w-full relative">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by company name, job role, or eligibility..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 rounded-xl text-xs sm:text-sm border border-slate-200 outline-none focus:border-[#6A38C2] focus:bg-white transition-all"
                            />
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <Button
                                type="submit"
                                className="bg-[#6A38C2] hover:bg-[#582cb0] text-white rounded-xl text-xs font-semibold h-10 px-5 flex-1 sm:flex-initial"
                            >
                                Search Referrals
                            </Button>

                            {(searchTerm || filterCompany) && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setSearchTerm('');
                                        setFilterCompany('');
                                    }}
                                    className="rounded-xl text-xs h-10 px-3 border-slate-200 text-slate-600"
                                >
                                    Clear
                                </Button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="py-20 text-center">
                        <Loader2 className="h-8 w-8 text-[#6A38C2] animate-spin mx-auto mb-3" />
                        <p className="text-xs text-slate-500">Loading referral opportunities...</p>
                    </div>
                ) : referralPosts.length === 0 ? (
                    <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-12 text-center max-w-lg mx-auto shadow-xs">
                        <Users className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                        <h3 className="font-bold text-slate-800 text-base">No Referral Posts Found</h3>
                        <p className="text-xs text-slate-500 mt-1 mb-5">
                            {searchTerm 
                                ? `No active opportunities matched "${searchTerm}". Try another search or offer one yourself!`
                                : "Be the pioneer! Publish a referral opportunity for your organization."
                            }
                        </p>
                        <Button 
                            onClick={handleOfferClick}
                            className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl h-9 px-5"
                        >
                            Publish Referral Opportunity
                        </Button>
                    </div>
                ) : (
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-xs font-medium text-slate-500">
                                Showing <span className="font-bold text-slate-800">{referralPosts.length}</span> active referral opportunities
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {referralPosts.map((referral) => (
                                <ReferralCard 
                                    key={referral._id} 
                                    referral={referral} 
                                    onRequestClick={handleOpenRequest}
                                    onColdEmailClick={(ref) => {
                                        setSelectedColdEmailReferral(ref);
                                        setIsColdEmailOpen(true);
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </main>

            {/* Modals */}
            <CreateReferralDialog 
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                onPostSuccess={fetchReferralPosts}
            />

            <RequestReferralDialog
                isOpen={isRequestOpen}
                onClose={() => {
                    setIsRequestOpen(false);
                    setSelectedReferral(null);
                }}
                referralPost={selectedReferral}
                onRequestSuccess={fetchReferralPosts}
            />

            <QuickColdEmailDialog
                isOpen={isColdEmailOpen}
                onClose={() => {
                    setIsColdEmailOpen(false);
                    setSelectedColdEmailReferral(null);
                }}
                referral={selectedColdEmailReferral}
            />

            <Footer />
        </div>
    );
};

export default Referrals;
