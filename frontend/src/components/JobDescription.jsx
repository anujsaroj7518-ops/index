import React, { useEffect, useState } from 'react';
import Navbar from './shared/Navbar';
import Footer from './Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { setSingleJob } from '@/redux/jobSlice';
import { setUser } from '@/redux/authSlice';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT, USER_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { SAMPLE_HIRING_COMPANIES } from '@/data/sampleJobs';
import { getReferralsForCompany } from '@/data/sampleReferrals';
import RequestReferralDialog from './referrals/RequestReferralDialog';
import QuickColdEmailDialog from './referrals/QuickColdEmailDialog';
import { 
    Building2, 
    MapPin, 
    Briefcase, 
    Users, 
    Sparkles, 
    Bookmark, 
    ArrowLeft, 
    Calendar, 
    CheckCircle2, 
    Send,
    Loader2,
    Mail,
    ExternalLink
} from 'lucide-react';

const JobDescription = () => {
    const params = useParams();
    const jobId = params.id;
    const { singleJob } = useSelector(store => store.job);
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [isApplied, setIsApplied] = useState(false);
    const [applying, setApplying] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    // Referral giving employees state
    const [referralEmployees, setReferralEmployees] = useState([]);
    const [selectedReferralForRequest, setSelectedReferralForRequest] = useState(null);
    const [selectedReferralForColdEmail, setSelectedReferralForColdEmail] = useState(null);
    const [isRequestOpen, setIsRequestOpen] = useState(false);
    const [isColdEmailOpen, setIsColdEmailOpen] = useState(false);

    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, { withCredentials: true });
                if (res.data.success) {
                    const fetchedJob = res.data.job;
                    dispatch(setSingleJob(fetchedJob));
                    
                    const applied = fetchedJob?.applications?.some(
                        application => (typeof application === 'object' ? application?.applicant?.toString() : application?.toString()) === user?._id?.toString()
                    );
                    setIsApplied(Boolean(applied));

                    const isSaved = user?.profile?.savedJobs?.some(
                        id => (typeof id === 'string' ? id : id?._id) === fetchedJob?._id
                    );
                    setSaved(Boolean(isSaved));
                }
            } catch (error) {
                console.log("Fetching from sample hiring companies dataset:", error);
                const sample = SAMPLE_HIRING_COMPANIES.find(j => j._id === jobId);
                if (sample) {
                    dispatch(setSingleJob(sample));
                    const isSaved = user?.profile?.savedJobs?.some(
                        id => (typeof id === 'string' ? id : id?._id) === sample._id
                    );
                    setSaved(Boolean(isSaved));
                }
            }
        };
        fetchSingleJob();
    }, [jobId, dispatch, user?._id]);

    const applyJobHandler = async () => {
        if (!user) {
            toast.error("Please login to apply for this job");
            navigate("/login");
            return;
        }

        try {
            setApplying(true);
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, { withCredentials: true });
            if (res.data.success) {
                setIsApplied(true);
                const updatedJob = {
                    ...singleJob,
                    applications: [...(singleJob?.applications || []), { applicant: user?._id }]
                };
                dispatch(setSingleJob(updatedJob));
                toast.success(res.data.message || "Job applied successfully!");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Could not apply for job");
        } finally {
            setApplying(false);
        }
    };

    useEffect(() => {
        if (singleJob?.company?.name) {
            const matches = getReferralsForCompany(singleJob.company.name);
            setReferralEmployees(matches);
        }
    }, [singleJob]);

    const handleOpenRequest = (referral) => {
        if (!user) {
            toast.error("Please login to request a referral.");
            navigate("/login");
            return;
        }
        setSelectedReferralForRequest(referral);
        setIsRequestOpen(true);
    };

    const handleOpenColdEmail = (referral) => {
        setSelectedReferralForColdEmail(referral);
        setIsColdEmailOpen(true);
    };

    const handleToggleSave = async () => {
        if (!user) {
            toast.error("Please log in to save jobs");
            navigate("/login");
            return;
        }

        try {
            setSaving(true);
            const res = await axios.patch(
                `${USER_API_END_POINT}/save-job/${jobId}`,
                {},
                { withCredentials: true }
            );
            if (res.data.success) {
                setSaved(res.data.isSaved);
                const updatedUser = {
                    ...user,
                    profile: {
                        ...user.profile,
                        savedJobs: res.data.savedJobs
                    }
                };
                dispatch(setUser(updatedUser));
                toast.success(res.data.message);
            }
        } catch (err) {
            console.error("Save job error:", err);
            toast.error("Could not update saved job status");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                
                {/* Back button */}
                <Link to="/jobs" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#6A38C2] mb-6 transition-colors">
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to All Jobs</span>
                </Link>

                {/* Main Header Card */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm mb-6">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-6 border-b border-slate-100">
                        
                        <div className="flex items-start gap-4">
                            <div className="h-16 w-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#6A38C2] font-black text-2xl shrink-0 overflow-hidden shadow-xs">
                                {singleJob?.company?.logo ? (
                                    <img 
                                        src={singleJob.company.logo} 
                                        alt={singleJob.company.name} 
                                        className="h-full w-full object-contain p-2" 
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            if (e.target.nextSibling) e.target.nextSibling.style.display = 'inline';
                                        }}
                                    />
                                ) : null}
                                <span style={{ display: singleJob?.company?.logo ? 'none' : 'inline' }} className="font-black text-xl text-[#6A38C2]">
                                    {singleJob?.company?.name?.slice(0, 2)?.toUpperCase() || "CO"}
                                </span>
                            </div>

                            <div>
                                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                    {singleJob?.title}
                                </h1>
                                
                                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2">
                                    {singleJob?.company?._id ? (
                                        <Link 
                                            to={`/companies/${singleJob.company._id}`}
                                            className="font-semibold text-slate-800 hover:text-[#6A38C2] flex items-center gap-1"
                                        >
                                            <Building2 className="h-3.5 w-3.5" />
                                            <span>{singleJob?.company?.name}</span>
                                        </Link>
                                    ) : (
                                        <span className="font-semibold text-slate-800">{singleJob?.company?.name || "Verified Company"}</span>
                                    )}

                                    <span>•</span>
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-3.5 w-3.5" />
                                        <span>{singleJob?.location || "Remote"}</span>
                                    </div>

                                    <span>•</span>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-3.5 w-3.5" />
                                        <span>Posted {singleJob?.createdAt?.split("T")[0]}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Top CTAs: Save & Apply */}
                        <div className="flex items-center gap-2.5 w-full sm:w-auto">
                            <Button
                                variant="outline"
                                onClick={handleToggleSave}
                                disabled={saving}
                                className={`rounded-xl border-slate-200 text-xs font-semibold gap-1.5 h-10 px-4 ${
                                    saved ? "bg-purple-50 text-[#6A38C2] border-purple-200" : "text-slate-700"
                                }`}
                            >
                                <Bookmark className={`h-4 w-4 ${saved ? "fill-[#6A38C2]" : ""}`} />
                                <span>{saved ? "Saved" : "Save Job"}</span>
                            </Button>

                            <Button
                                onClick={isApplied ? null : applyJobHandler}
                                disabled={isApplied || applying}
                                className={`flex-1 sm:flex-initial rounded-xl text-xs font-semibold h-10 px-6 gap-2 shadow-sm ${
                                    isApplied
                                        ? "bg-slate-200 text-slate-600 cursor-not-allowed"
                                        : "bg-[#6A38C2] hover:bg-[#582cb0] text-white shadow-purple-500/20"
                                }`}
                            >
                                {applying ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        <span>Applying...</span>
                                    </>
                                ) : isApplied ? (
                                    <>
                                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                        <span>Already Applied</span>
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-4 w-4" />
                                        <span>Apply Now</span>
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>

                    {/* Key Attributes Pills */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Experience</span>
                            <span className="text-sm font-bold text-slate-800 mt-0.5 block">{singleJob?.experienceLevel || singleJob?.experience || 0} Years Min</span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Offered CTC</span>
                            <span className="text-sm font-bold text-emerald-700 mt-0.5 block">₹{singleJob?.salary} LPA</span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Job Type</span>
                            <span className="text-sm font-bold text-slate-800 mt-0.5 block">{singleJob?.jobType || "Full-time"}</span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Applicants</span>
                            <span className="text-sm font-bold text-purple-700 mt-0.5 block">{singleJob?.applications?.length || 0} Candidates</span>
                        </div>
                    </div>
                </div>

                {/* The INDEX Superpower Actions (Journey Link) */}
                <div className="bg-gradient-to-r from-purple-50 via-indigo-50/50 to-white border border-purple-200/80 rounded-3xl p-6 sm:p-7 mb-6 shadow-xs">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="space-y-1">
                            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A38C2]">
                                <Sparkles className="h-3.5 w-3.5" />
                                <span>Boost Your Callback Chance by 400%</span>
                            </div>
                            <h3 className="font-extrabold text-base text-slate-900">
                                Get an internal referral at {singleJob?.company?.name || "this company"}
                            </h3>
                            <p className="text-xs text-slate-500 max-w-lg leading-relaxed">
                                Don't rely solely on cold applications. Find employees working here who offer referrals, or draft a custom cold email to the hiring team.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                            <Link
                                to={`/referrals?company=${encodeURIComponent(singleJob?.company?.name || "")}&role=${encodeURIComponent(singleJob?.title || "")}`}
                            >
                                <Button className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl gap-1.5 h-9">
                                    <Users className="h-4 w-4" />
                                    <span>Find Referrals</span>
                                </Button>
                            </Link>

                            <Link
                                to={`/cold-email?company=${encodeURIComponent(singleJob?.company?.name || "")}&role=${encodeURIComponent(singleJob?.title || "")}`}
                            >
                                <Button variant="outline" className="border-purple-200 bg-white text-[#6A38C2] hover:bg-purple-100/50 text-xs font-semibold rounded-xl gap-1.5 h-9">
                                    <Sparkles className="h-4 w-4" />
                                    <span>Draft Cold Email</span>
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Verified Employees Offering Referrals for this Company */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm mb-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A38C2] mb-1">
                                <Users className="h-3.5 w-3.5" />
                                <span>Direct Internal Referrals</span>
                            </div>
                            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                                Employees Ready to Refer at {singleJob?.company?.name || "this Company"}
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Reach out directly to verified employees. Request an internal referral or send a personalized cold email through your mail app.
                            </p>
                        </div>

                        <Link
                            to={`/referrals?company=${encodeURIComponent(singleJob?.company?.name || "")}`}
                            className="text-xs font-bold text-[#6A38C2] hover:underline shrink-0"
                        >
                            View Marketplace →
                        </Link>
                    </div>

                    {referralEmployees.length === 0 ? (
                        <div className="text-center py-8">
                            <Users className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                            <p className="text-xs text-slate-500">No employees listed yet for this company.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                            {referralEmployees.map((ref) => {
                                const emp = ref.employee;
                                const empEmail = emp?.email || `${emp?.fullname?.replace(/\s+/g, '.').toLowerCase()}@${(singleJob?.company?.name || ref.company || 'company').toLowerCase().replace(/\s+/g, '')}.com`;

                                return (
                                    <div 
                                        key={ref._id}
                                        className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-5 hover:border-purple-300 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
                                    >
                                        <div>
                                            {/* Employee header */}
                                            <div className="flex items-start justify-between gap-3 mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-11 w-11 rounded-2xl bg-purple-100 text-[#6A38C2] flex items-center justify-center font-bold text-sm shrink-0 overflow-hidden shadow-xs">
                                                        {emp?.profile?.profilePhoto ? (
                                                            <img src={emp.profile.profilePhoto} alt={emp.fullname} className="h-full w-full object-cover" />
                                                        ) : (
                                                            <span>{emp?.fullname?.slice(0, 2)?.toUpperCase() || "EM"}</span>
                                                        )}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="flex items-center gap-1.5">
                                                            <h4 className="font-bold text-sm text-slate-900 truncate">
                                                                {emp?.fullname}
                                                            </h4>
                                                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-100 shrink-0" title="Verified Employee" />
                                                        </div>
                                                        <p className="text-xs text-slate-500 truncate">
                                                            {emp?.profile?.designation || "Engineer"} at <span className="font-semibold text-slate-700">{ref.company}</span>
                                                        </p>
                                                        <div className="flex items-center gap-1 text-[11px] text-[#6A38C2] font-mono mt-0.5">
                                                            <Mail className="h-3 w-3 shrink-0" />
                                                            <span className="truncate">{empEmail}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2 py-0.5 rounded-md shrink-0">
                                                    {ref.availablePositions} Slots
                                                </span>
                                            </div>

                                            {/* Referral Role & Note */}
                                            <div className="bg-white p-3 rounded-xl border border-slate-100 mb-3 text-xs">
                                                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                                                    Referral Role
                                                </div>
                                                <div className="font-semibold text-slate-800 line-clamp-1">
                                                    {ref.jobRole}
                                                </div>
                                                <p className="text-[11px] text-slate-500 italic mt-1.5 line-clamp-2">
                                                    "{ref.description}"
                                                </p>
                                            </div>
                                        </div>

                                        {/* Action buttons */}
                                        <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => handleOpenColdEmail(ref)}
                                                className="border-purple-200 text-[#6A38C2] hover:bg-purple-50 text-xs font-semibold rounded-xl h-8 px-2.5 gap-1.5 flex-1"
                                                title="Open Mail client or draft cold email"
                                            >
                                                <Mail className="h-3.5 w-3.5" />
                                                <span>Cold Email</span>
                                            </Button>

                                            <Button
                                                type="button"
                                                onClick={() => handleOpenRequest(ref)}
                                                className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl h-8 px-3 gap-1.5 shadow-xs flex-1"
                                            >
                                                <Send className="h-3 w-3" />
                                                <span>Request Referral</span>
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Job Description & Requirements Content */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">
                            About The Opportunity
                        </h2>
                        <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                            {singleJob?.description}
                        </div>
                    </div>

                    {singleJob?.requirements && singleJob.requirements.length > 0 && (
                        <div>
                            <h2 className="text-lg font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">
                                Key Requirements & Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {singleJob.requirements.map((req, idx) => (
                                    <span 
                                        key={idx}
                                        className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
                                    >
                                        {req}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Referral Request Dialog */}
                <RequestReferralDialog
                    isOpen={isRequestOpen}
                    onClose={() => {
                        setIsRequestOpen(false);
                        setSelectedReferralForRequest(null);
                    }}
                    referralPost={selectedReferralForRequest}
                />

                {/* Quick Cold Email Modal */}
                <QuickColdEmailDialog
                    isOpen={isColdEmailOpen}
                    onClose={() => {
                        setIsColdEmailOpen(false);
                        setSelectedReferralForColdEmail(null);
                    }}
                    referral={selectedReferralForColdEmail}
                    job={singleJob}
                />

            </main>

            <Footer />
        </div>
    );
};

export default JobDescription;
