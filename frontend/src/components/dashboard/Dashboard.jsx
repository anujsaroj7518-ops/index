import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import Footer from '../Footer';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { 
    LayoutDashboard, 
    Briefcase, 
    Bookmark, 
    Users, 
    CheckCircle2, 
    Clock, 
    XCircle, 
    ExternalLink, 
    PlusCircle, 
    Sparkles, 
    Building2, 
    Trash2, 
    Check, 
    X,
    FileText,
    Loader2 
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { 
    APPLICATION_API_END_POINT, 
    USER_API_END_POINT, 
    REFERRAL_API_END_POINT 
} from '@/utils/constant';
import { toast } from 'sonner';

const Dashboard = () => {
    const { user } = useSelector(store => store.auth);
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const activeTab = searchParams.get('tab') || 'applied';

    const [appliedJobs, setAppliedJobs] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [sentReferralRequests, setSentReferralRequests] = useState([]);
    const [incomingReferralRequests, setIncomingReferralRequests] = useState([]);
    const [myReferralPosts, setMyReferralPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }

        const fetchDashboardData = async () => {
            try {
                setLoading(true);

                // 1. Applied jobs
                try {
                    const appRes = await axios.get(`${APPLICATION_API_END_POINT}/get`, { withCredentials: true });
                    if (appRes.data.success) {
                        setAppliedJobs(appRes.data.application || []);
                    }
                } catch (e) {
                    console.log("No applied jobs or error", e);
                }

                // 2. Saved jobs
                try {
                    const saveRes = await axios.get(`${USER_API_END_POINT}/saved-jobs`, { withCredentials: true });
                    if (saveRes.data.success) {
                        setSavedJobs(saveRes.data.savedJobs || []);
                    }
                } catch (e) {
                    console.log("No saved jobs or error", e);
                }

                // 3. Sent referral requests
                try {
                    const sentRes = await axios.get(`${REFERRAL_API_END_POINT}/requests/sent`, { withCredentials: true });
                    if (sentRes.data.success) {
                        setSentReferralRequests(sentRes.data.requests || []);
                    }
                } catch (e) {
                    console.log("No sent requests", e);
                }

                // 4. Incoming requests (for employees/referrers)
                try {
                    const inRes = await axios.get(`${REFERRAL_API_END_POINT}/requests/incoming`, { withCredentials: true });
                    if (inRes.data.success) {
                        setIncomingReferralRequests(inRes.data.requests || []);
                    }
                } catch (e) {
                    console.log("No incoming requests", e);
                }

                // 5. My referral posts
                try {
                    const myPostsRes = await axios.get(`${REFERRAL_API_END_POINT}/posts/mine`, { withCredentials: true });
                    if (myPostsRes.data.success) {
                        setMyReferralPosts(myPostsRes.data.referralPosts || []);
                    }
                } catch (e) {
                    console.log("No referral posts", e);
                }

            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [user, navigate]);

    // Handle accept / reject of referral requests
    const handleUpdateReferralStatus = async (requestId, newStatus) => {
        try {
            const res = await axios.patch(
                `${REFERRAL_API_END_POINT}/request/status/${requestId}`,
                { status: newStatus },
                { withCredentials: true }
            );
            if (res.data.success) {
                toast.success(`Referral request ${newStatus}`);
                setIncomingReferralRequests(incomingReferralRequests.map(r => 
                    r._id === requestId ? { ...r, status: newStatus } : r
                ));
            }
        } catch (error) {
            console.error("Status update error:", error);
            toast.error("Failed to update status");
        }
    };

    // Calculate profile completion percentage
    const calculateProfileCompletion = () => {
        if (!user) return 0;
        let score = 0;
        if (user.fullname) score += 15;
        if (user.email) score += 15;
        if (user.phoneNumber) score += 10;
        if (user.profile?.bio) score += 15;
        if (user.profile?.skills?.length > 0) score += 15;
        if (user.profile?.resume) score += 15;
        if (user.profile?.profilePhoto) score += 15;
        return Math.min(score, 100);
    };

    const completionPercent = calculateProfileCompletion();

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                
                {/* User Summary Header Card */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs mb-8">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16 border-2 border-purple-100 shadow-xs">
                                <AvatarImage src={user?.profile?.profilePhoto} alt={user?.fullname} />
                                <AvatarFallback className="bg-purple-100 text-[#6A38C2] font-black text-xl">
                                    {user?.fullname?.slice(0, 2)?.toUpperCase() || "US"}
                                </AvatarFallback>
                            </Avatar>

                            <div>
                                <div className="flex items-center gap-2">
                                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                                        {user?.fullname}
                                    </h1>
                                    {(user?.isVerified || user?.isCompanyEmailVerified) && (
                                        <CheckCircle2 className="h-4 w-4 text-emerald-500 fill-emerald-100 shrink-0" title="Verified Member" />
                                    )}
                                </div>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    {user?.profile?.designation || "Member"} {user?.profile?.currentCompany && `@ ${user.profile.currentCompany}`}
                                </p>
                                <span className="inline-block mt-2 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-purple-100 text-[#6A38C2]">
                                    Role: {user?.role === 'student' ? 'Job Seeker' : user?.role}
                                </span>
                            </div>
                        </div>

                        {/* Profile completion gauge */}
                        <div className="w-full md:w-64 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <div className="flex items-center justify-between text-xs mb-1.5">
                                <span className="font-semibold text-slate-700">Profile Strength</span>
                                <span className="font-bold text-[#6A38C2]">{completionPercent}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full transition-all duration-500" 
                                    style={{ width: `${completionPercent}%` }}
                                ></div>
                            </div>
                            <Link to="/profile" className="text-[11px] text-[#6A38C2] hover:underline font-semibold block mt-2 text-right">
                                Complete Profile →
                            </Link>
                        </div>
                    </div>

                    {/* Quick Metric Tiles */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                        <div className="bg-purple-50/50 p-4 rounded-2xl border border-purple-100/60">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 block">Applied Jobs</span>
                            <span className="text-2xl font-black text-slate-900 mt-1 block">{appliedJobs.length}</span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Saved Jobs</span>
                            <span className="text-2xl font-black text-slate-900 mt-1 block">{savedJobs.length}</span>
                        </div>
                        <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/60">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block">Referral Requests Sent</span>
                            <span className="text-2xl font-black text-slate-900 mt-1 block">{sentReferralRequests.length}</span>
                        </div>
                        <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/60">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">Incoming Requests</span>
                            <span className="text-2xl font-black text-slate-900 mt-1 block">{incomingReferralRequests.length}</span>
                        </div>
                    </div>
                </div>

                {/* Dashboard Tabs Bar */}
                <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-slate-200 pb-3">
                    <button
                        onClick={() => setSearchParams({ tab: 'applied' })}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            activeTab === 'applied' 
                                ? "bg-[#6A38C2] text-white shadow-xs" 
                                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                        }`}
                    >
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>Applied Jobs ({appliedJobs.length})</span>
                    </button>

                    <button
                        onClick={() => setSearchParams({ tab: 'saved' })}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            activeTab === 'saved' 
                                ? "bg-[#6A38C2] text-white shadow-xs" 
                                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                        }`}
                    >
                        <Bookmark className="h-3.5 w-3.5" />
                        <span>Saved Jobs ({savedJobs.length})</span>
                    </button>

                    <button
                        onClick={() => setSearchParams({ tab: 'referrals' })}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            activeTab === 'referrals' 
                                ? "bg-[#6A38C2] text-white shadow-xs" 
                                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                        }`}
                    >
                        <Users className="h-3.5 w-3.5" />
                        <span>Referral Requests ({sentReferralRequests.length})</span>
                    </button>

                    {(user?.role === 'employee' || user?.role === 'recruiter' || incomingReferralRequests.length > 0) && (
                        <button
                            onClick={() => setSearchParams({ tab: 'incoming' })}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                activeTab === 'incoming' 
                                ? "bg-[#6A38C2] text-white shadow-xs" 
                                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                            }`}
                        >
                            <Users className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Incoming Requests ({incomingReferralRequests.length})</span>
                        </button>
                    )}

                    {user?.role === 'recruiter' && (
                        <Link to="/admin/jobs">
                            <Button size="sm" variant="outline" className="text-xs rounded-xl border-purple-200 text-[#6A38C2] h-9">
                                Manage Recruiter Jobs →
                            </Button>
                        </Link>
                    )}
                </div>

                {/* Tab 1: Applied Jobs Table */}
                {activeTab === 'applied' && (
                    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-bold text-base text-slate-900">Your Submitted Applications</h2>
                            <Link to="/jobs">
                                <Button size="sm" variant="ghost" className="text-[#6A38C2] text-xs">Explore more jobs</Button>
                            </Link>
                        </div>

                        {appliedJobs.length === 0 ? (
                            <div className="py-12 text-center">
                                <Briefcase className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                                <p className="text-xs text-slate-500">You haven't submitted any job applications yet.</p>
                                <Link to="/jobs" className="mt-3 inline-block">
                                    <Button size="sm" className="bg-[#6A38C2] text-white text-xs rounded-xl">Browse Open Jobs</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs">
                                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase text-[10px]">
                                        <tr>
                                            <th className="py-3 px-4">Role & Company</th>
                                            <th className="py-3 px-4">Applied Date</th>
                                            <th className="py-3 px-4">Status</th>
                                            <th className="py-3 px-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {appliedJobs.map((app) => (
                                            <tr key={app._id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="py-3 px-4 font-semibold text-slate-900">
                                                    <div>{app.job?.title || "Role unavailable"}</div>
                                                    <div className="text-[11px] text-slate-400 font-normal">{app.job?.company?.name || "Company"}</div>
                                                </td>
                                                <td className="py-3 px-4 text-slate-500">
                                                    {app.createdAt ? app.createdAt.split("T")[0] : "Recently"}
                                                </td>
                                                <td className="py-3 px-4">
                                                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                                        app.status === 'accepted' 
                                                            ? "bg-emerald-100 text-emerald-800" 
                                                            : app.status === 'rejected' 
                                                            ? "bg-rose-100 text-rose-800" 
                                                            : "bg-amber-100 text-amber-800"
                                                    }`}>
                                                        {app.status || 'pending'}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 text-right">
                                                    {app.job?._id && (
                                                        <Link to={`/description/${app.job._id}`}>
                                                            <Button size="sm" variant="outline" className="text-[11px] h-7 px-3 rounded-lg">
                                                                View Job
                                                            </Button>
                                                        </Link>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 2: Saved Jobs */}
                {activeTab === 'saved' && (
                    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
                        <h2 className="font-bold text-base text-slate-900 mb-4">Bookmarked Positions</h2>

                        {savedJobs.length === 0 ? (
                            <div className="py-12 text-center">
                                <Bookmark className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                                <p className="text-xs text-slate-500">You haven't bookmarked any jobs yet.</p>
                                <Link to="/jobs" className="mt-3 inline-block">
                                    <Button size="sm" className="bg-[#6A38C2] text-white text-xs rounded-xl">Explore Jobs</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {savedJobs.map((job) => (
                                    <div key={job._id} className="p-4 rounded-2xl border border-slate-200 hover:border-purple-200 transition-all flex flex-col justify-between">
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">{job.title}</h4>
                                            <p className="text-xs text-slate-500 mt-0.5">{job.company?.name || "Company"} • {job.location}</p>
                                            <p className="text-xs text-slate-600 line-clamp-2 mt-2">{job.description}</p>
                                        </div>
                                        <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between">
                                            <span className="text-xs font-semibold text-emerald-700">₹{job.salary} LPA</span>
                                            <Link to={`/description/${job._id}`}>
                                                <Button size="sm" className="bg-[#6A38C2] text-white text-xs rounded-xl h-7 px-3">
                                                    Apply
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 3: Sent Referral Requests */}
                {activeTab === 'referrals' && (
                    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-bold text-base text-slate-900">Referrals You Have Requested</h2>
                            <Link to="/referrals">
                                <Button size="sm" variant="ghost" className="text-[#6A38C2] text-xs">Request More Referrals</Button>
                            </Link>
                        </div>

                        {sentReferralRequests.length === 0 ? (
                            <div className="py-12 text-center">
                                <Users className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                                <p className="text-xs text-slate-500">You haven't requested any referrals yet.</p>
                                <Link to="/referrals" className="mt-3 inline-block">
                                    <Button size="sm" className="bg-[#6A38C2] text-white text-xs rounded-xl">Browse Referrals Marketplace</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {sentReferralRequests.map((req) => (
                                    <div key={req._id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-bold text-sm text-slate-900">{req.jobRole}</h4>
                                                <span className="text-xs font-semibold text-slate-500">at {req.company}</span>
                                            </div>
                                            <p className="text-xs text-slate-500 mt-0.5">
                                                Employee Contact: <strong className="text-slate-700">{req.employee?.fullname || "Employee"}</strong>
                                            </p>
                                            <p className="text-xs text-slate-600 italic mt-2 bg-white p-2 rounded-xl border border-slate-100 max-w-xl">
                                                "{req.personalizedMessage}"
                                            </p>
                                            {req.employeeNote && (
                                                <p className="text-xs text-purple-700 mt-1 font-medium">
                                                    Employee note: {req.employeeNote}
                                                </p>
                                            )}
                                        </div>

                                        <div className="shrink-0">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                                req.status === 'accepted' 
                                                    ? "bg-emerald-100 text-emerald-800" 
                                                    : req.status === 'rejected' 
                                                    ? "bg-rose-100 text-rose-800" 
                                                    : "bg-amber-100 text-amber-800"
                                            }`}>
                                                {req.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 4: Incoming Referral Requests (For Employee to Accept/Reject) */}
                {activeTab === 'incoming' && (
                    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
                        <h2 className="font-bold text-base text-slate-900 mb-4">
                            Review Incoming Referral Requests
                        </h2>

                        {incomingReferralRequests.length === 0 ? (
                            <div className="py-12 text-center">
                                <Users className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                                <p className="text-xs text-slate-500">No incoming referral requests to review right now.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {incomingReferralRequests.map((req) => (
                                    <div key={req._id} className="p-5 rounded-2xl border border-slate-200/90 bg-white shadow-xs space-y-3">
                                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-10 w-10 border border-purple-100">
                                                    <AvatarImage src={req.candidate?.profile?.profilePhoto} />
                                                    <AvatarFallback className="bg-purple-100 text-[#6A38C2] font-bold text-xs">
                                                        {req.candidate?.fullname?.slice(0, 2)?.toUpperCase() || "CA"}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <h4 className="font-bold text-sm text-slate-900">{req.candidate?.fullname}</h4>
                                                    <p className="text-xs text-slate-500">{req.candidate?.email} • {req.jobRole} at {req.company}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                {req.status === 'pending' ? (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            onClick={() => handleUpdateReferralStatus(req._id, 'accepted')}
                                                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs rounded-xl h-8 px-3 gap-1"
                                                        >
                                                            <Check className="h-3.5 w-3.5" />
                                                            <span>Accept & Refer</span>
                                                        </Button>

                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => handleUpdateReferralStatus(req._id, 'rejected')}
                                                            className="border-rose-200 text-rose-600 hover:bg-rose-50 text-xs rounded-xl h-8 px-3 gap-1"
                                                        >
                                                            <X className="h-3.5 w-3.5" />
                                                            <span>Decline</span>
                                                        </Button>
                                                    </>
                                                ) : (
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                                        req.status === 'accepted' ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                                                    }`}>
                                                        {req.status}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-700">
                                            <span className="font-semibold text-slate-900 block mb-1">Candidate Pitch:</span>
                                            <p className="leading-relaxed">{req.personalizedMessage}</p>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
                                            {req.resumeUrl && (
                                                <a
                                                    href={req.resumeUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-[#6A38C2] hover:underline font-semibold flex items-center gap-1"
                                                >
                                                    <FileText className="h-3.5 w-3.5" />
                                                    <span>View Resume / Credentials</span>
                                                </a>
                                            )}
                                            {req.portfolioUrl && (
                                                <a
                                                    href={req.portfolioUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-slate-600 hover:underline flex items-center gap-1"
                                                >
                                                    <ExternalLink className="h-3.5 w-3.5" />
                                                    <span>Portfolio / LinkedIn</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Dashboard;
