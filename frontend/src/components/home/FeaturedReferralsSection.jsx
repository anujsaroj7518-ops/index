import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight, CheckCircle2, Building2, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import axios from 'axios';
import { REFERRAL_API_END_POINT } from '@/utils/constant';

const FeaturedReferralsSection = () => {
    const [referrals, setReferrals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReferrals = async () => {
            try {
                const res = await axios.get(`${REFERRAL_API_END_POINT}/posts`);
                if (res.data.success) {
                    setReferrals(res.data.referralPosts || []);
                }
            } catch (err) {
                console.log("Error loading referrals:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchReferrals();
    }, []);

    return (
        <section className="bg-slate-50/70 border-y border-slate-200/60 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A38C2] mb-1.5">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Core INDEX Advantage</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Employees Offering <span className="text-[#6A38C2]">Internal Referrals</span>
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Skip the black hole of cold applications. Connect directly with insiders ready to refer you.
                        </p>
                    </div>

                    <Link to="/referrals">
                        <Button variant="ghost" className="text-[#6A38C2] hover:text-[#582cb0] hover:bg-purple-100/60 font-semibold gap-1 text-sm">
                            <span>View All Referrals</span>
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>

                {referrals.length === 0 && !loading ? (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center max-w-lg mx-auto shadow-xs">
                        <Users className="h-10 w-10 text-purple-400 mx-auto mb-3" />
                        <h3 className="font-bold text-slate-800 text-sm">Be the First Employee to Offer a Referral</h3>
                        <p className="text-xs text-slate-500 mt-1 mb-4">
                            Help deserving candidates enter your company and build your professional network.
                        </p>
                        <Link to="/referrals">
                            <Button className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl">
                                Post Referral Opportunity
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {referrals.slice(0, 3).map((item) => (
                            <div 
                                key={item._id}
                                className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:border-purple-200 transition-all flex flex-col justify-between"
                            >
                                <div>
                                    {/* Employee info */}
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="h-11 w-11 rounded-full bg-purple-100 text-[#6A38C2] flex items-center justify-center font-bold text-sm shrink-0 overflow-hidden">
                                            {item.employee?.profile?.profilePhoto ? (
                                                <img src={item.employee.profile.profilePhoto} alt={item.employee.fullname} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                                            ) : (
                                                <span>{item.employee?.fullname?.slice(0, 2)?.toUpperCase() || "EM"}</span>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-1.5">
                                                <h4 className="font-semibold text-sm text-slate-900 truncate">
                                                    {item.employee?.fullname || "Verified Employee"}
                                                </h4>
                                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" title="Verified Employee" />
                                            </div>
                                            <p className="text-xs text-slate-500 truncate">
                                                {item.employee?.profile?.designation || "Engineer"} at <span className="font-medium text-slate-700">{item.company}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Role being referred */}
                                    <div className="bg-purple-50/60 rounded-xl p-3 mb-3 border border-purple-100/50">
                                        <span className="text-[10px] uppercase font-bold text-[#6A38C2] tracking-wider block">
                                            Referral Position
                                        </span>
                                        <h5 className="font-bold text-sm text-slate-900 mt-0.5">
                                            {item.jobRole}
                                        </h5>
                                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                                            <span>Exp: {item.experienceRequired || "Any"}</span>
                                            <span>•</span>
                                            <span className="text-emerald-700 font-semibold">{item.availablePositions} Slots Open</span>
                                        </div>
                                    </div>

                                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                                        "{item.description}"
                                    </p>
                                </div>

                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                                    <span className="text-[11px] text-slate-400">
                                        {item.eligibility ? `Requirement: ${item.eligibility}` : "Deserving candidates welcome"}
                                    </span>
                                    <Link to={`/referrals?refId=${item._id}`}>
                                        <Button size="sm" className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs rounded-xl h-8 px-3">
                                            Request Referral
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
};

export default FeaturedReferralsSection;
