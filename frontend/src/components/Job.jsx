import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Bookmark, MapPin, Building2, ExternalLink, ArrowRight, Check } from 'lucide-react';
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

const Job = ({ job }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector(store => store.auth);

    const isInitiallySaved = user?.profile?.savedJobs?.some(
        id => (typeof id === 'string' ? id : id?._id) === job?._id
    );
    const [saved, setSaved] = useState(isInitiallySaved);
    const [saving, setSaving] = useState(false);

    const dayAgoFunction = (mongodbTime) => {
        if (!mongodbTime) return "Recently";
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const timeDifference = currentTime - createdAt;
        const days = Math.floor(timeDifference / (1000 * 24 * 60 * 60));
        if (days === 0) return "Today";
        if (days === 1) return "1 day ago";
        return `${days} days ago`;
    };

    const handleToggleSave = async (e) => {
        e.stopPropagation();
        if (!user) {
            toast.error("Please log in to save jobs");
            navigate("/login");
            return;
        }

        try {
            setSaving(true);
            const res = await axios.patch(
                `${USER_API_END_POINT}/save-job/${job?._id}`,
                {},
                { withCredentials: true }
            );
            if (res.data.success) {
                setSaved(res.data.isSaved);
                // Update local redux user object with updated savedJobs list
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
        <div 
            onClick={() => navigate(`/description/${job?._id}`)}
            className="group relative bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-lg hover:border-purple-300 transition-all duration-200 cursor-pointer flex flex-col justify-between h-full"
        >
            <div>
                {/* Header: Date + Bookmark */}
                <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-medium text-slate-400">
                        {dayAgoFunction(job?.createdAt)}
                    </span>
                    <button
                        onClick={handleToggleSave}
                        disabled={saving}
                        aria-label="Save Job"
                        className={`p-2 rounded-full border transition-all ${
                            saved 
                                ? "bg-purple-100 text-[#6A38C2] border-purple-200" 
                                : "bg-slate-50 text-slate-400 hover:text-slate-600 hover:bg-slate-100 border-slate-200/80"
                        }`}
                    >
                        <Bookmark className={`h-4 w-4 ${saved ? "fill-[#6A38C2]" : ""}`} />
                    </button>
                </div>

                {/* Company Logo & Details */}
                <div className="flex items-start gap-3 mb-3">
                    <div className="h-11 w-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#6A38C2] font-black text-sm shrink-0 overflow-hidden shadow-2xs">
                        {job?.company?.logo ? (
                            <img 
                                src={job.company.logo} 
                                alt={job?.company?.name} 
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-contain p-1.5"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    if (e.target.nextSibling) e.target.nextSibling.style.display = 'inline';
                                }}
                            />
                        ) : null}
                        <span style={{ display: job?.company?.logo ? 'none' : 'inline' }} className="font-bold text-xs text-[#6A38C2]">
                            {job?.company?.name?.slice(0, 2)?.toUpperCase() || "CO"}
                        </span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-xs text-slate-800 truncate">
                            {job?.company?.name || "Verified Employer"}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                            <MapPin className="h-3 w-3 shrink-0" />
                            <span className="truncate">{job?.location || "Remote"}</span>
                        </div>
                    </div>
                </div>

                {/* Job Title & Description */}
                <h3 className="font-bold text-base text-slate-900 group-hover:text-[#6A38C2] transition-colors line-clamp-1 mb-1.5">
                    {job?.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {job?.description}
                </p>
            </div>

            {/* Badges & Actions */}
            <div className="mt-4 pt-3 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-1.5 mb-3 text-[11px]">
                    <span className="px-2 py-0.5 rounded-md bg-purple-50 text-[#6A38C2] font-semibold">
                        {job?.position ? `${job.position} Openings` : "Actively Hiring"}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
                        {job?.jobType || "Full-time"}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-semibold">
                        ₹{job?.salary} LPA
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <Button 
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/description/${job?._id}`);
                        }}
                        className="flex-1 rounded-xl text-xs font-semibold border-slate-200 text-slate-700 hover:bg-slate-50 h-8"
                    >
                        View Details
                    </Button>
                    <Link
                        to={`/referrals?company=${encodeURIComponent(job?.company?.name || "")}&role=${encodeURIComponent(job?.title || "")}`}
                        onClick={(e) => e.stopPropagation()}
                        className="px-2.5 h-8 rounded-xl bg-purple-50 text-[#6A38C2] hover:bg-purple-100 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="Find Employee Referral"
                    >
                        <span>Referral</span>
                        <ArrowRight className="h-3 w-3" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default React.memo(Job);
